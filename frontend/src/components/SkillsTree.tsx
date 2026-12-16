"use client";

import { useLayoutEffect, useMemo, useRef, useState } from "react";
import { SkillCategory } from "@/lib/types";
import { getTechIconInfo } from "@/lib/techIcons";

type Point = { x: number; y: number };
type TreeNode = { name: string; point: Point };
type TreeGroup = { title: string; branch: Point; nodes: TreeNode[] };

const ROOT_X = 16;
const BRANCH_X_FALLBACK = 160; // used only for the first render, before box widths are measured
const FAN_LENGTH = 70; // horizontal distance from a category box's right edge to its skill nodes
const NAME_ROOM = 170; // room for the skill name text after each icon
const BRANCH_MARGIN = 30; // clearance kept between root and the widest box's left edge
const ITEM_PITCH = 28;
const GROUP_GAP = 70; // wide separation between categories so one branch's lines never crowd another's box
const MARGIN_Y = 14;
const MAX_BRANCH_MARGIN = 280; // upper bound when pushing the boxes right to clear crossing lines
const MARGIN_STEP = 6;
const BOX_HALF_HEIGHT = 15; // approximate half-height of a category box
const CROSS_CLEARANCE = 10; // how far a trunk line must stay from another category's box

function dist(a: Point, b: Point) {
  return Math.hypot(b.x - a.x, b.y - a.y);
}

// True when no category's trunk line (root -> its box) passes through any
// other category's box. A wide box in the middle would otherwise sit right
// on the path of a line running to a narrower box above or below it.
function trunksAvoidBoxes(
  branchX: number,
  widths: number[],
  branchYs: number[],
  rootY: number
): boolean {
  const STEPS = 100;
  for (let g = 0; g < widths.length; g++) {
    const endX = branchX - widths[g];
    const endY = branchYs[g];
    for (let h = 0; h < widths.length; h++) {
      if (h === g) continue;
      const left = branchX - widths[h] - CROSS_CLEARANCE;
      const right = branchX + CROSS_CLEARANCE;
      const top = branchYs[h] - BOX_HALF_HEIGHT - CROSS_CLEARANCE;
      const bottom = branchYs[h] + BOX_HALF_HEIGHT + CROSS_CLEARANCE;
      for (let s = 0; s <= STEPS; s++) {
        const t = s / STEPS;
        const x = ROOT_X + (endX - ROOT_X) * t;
        const y = rootY + (endY - rootY) * t;
        if (x >= left && x <= right && y >= top && y <= bottom) return false;
      }
    }
  }
  return true;
}

export default function SkillsTree({ categories }: { categories: SkillCategory[] }) {
  const labelRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const [boxWidths, setBoxWidths] = useState<number[] | null>(null);

  // Dynamic, not guessed: BRANCH_X is derived from the widest measured
  // category box + a fixed clearance, so a long label like "Frameworks &
  // Technologies" can never push a box into negative x and get clipped —
  // it just pushes BRANCH_X (and everything to its right) out instead.
  //
  // On top of that, the boxes are pushed further right, only as far as
  // needed, until no category's line to the root runs through another
  // category's box (e.g. the wide middle box sitting on the line to a
  // narrower box above it).
  const rows = useMemo(() => {
    let cursorY = MARGIN_Y;
    return categories.map((cat) => {
      const top = cursorY;
      const ys = cat.items.map((_, i) => top + i * ITEM_PITCH + ITEM_PITCH / 2);
      cursorY = top + cat.items.length * ITEM_PITCH + GROUP_GAP;
      return { branchY: (ys[0] + ys[ys.length - 1]) / 2, lastY: ys[ys.length - 1] };
    });
  }, [categories]);

  const branchX = useMemo(() => {
    if (!boxWidths || boxWidths.length === 0 || rows.length === 0) return BRANCH_X_FALLBACK;
    const widest = Math.max(...boxWidths);
    const rootY = (rows[rows.length - 1].lastY + ITEM_PITCH / 2 + MARGIN_Y) / 2;
    const branchYs = rows.map((r) => r.branchY);
    for (let margin = BRANCH_MARGIN; margin <= MAX_BRANCH_MARGIN; margin += MARGIN_STEP) {
      const bx = widest + margin;
      if (trunksAvoidBoxes(bx, boxWidths, branchYs, rootY)) return bx;
    }
    return widest + MAX_BRANCH_MARGIN;
  }, [boxWidths, rows]);
  const nodeX = branchX + FAN_LENGTH;

  const groups: TreeGroup[] = useMemo(() => {
    let cursorY = MARGIN_Y;
    return categories.map((cat) => {
      const top = cursorY;
      const nodes: TreeNode[] = cat.items.map((item, i) => ({
        name: item,
        point: { x: nodeX, y: top + i * ITEM_PITCH + ITEM_PITCH / 2 },
      }));
      const branchY = (nodes[0].point.y + nodes[nodes.length - 1].point.y) / 2;
      cursorY = top + cat.items.length * ITEM_PITCH + GROUP_GAP;
      return { title: cat.title, branch: { x: branchX, y: branchY }, nodes };
    });
  }, [categories, branchX, nodeX]);

  const totalHeight = useMemo(() => {
    if (groups.length === 0) return 0;
    const lastGroup = groups[groups.length - 1];
    const lastNode = lastGroup.nodes[lastGroup.nodes.length - 1];
    return lastNode.point.y + ITEM_PITCH / 2 + MARGIN_Y;
  }, [groups]);

  const root: Point = { x: ROOT_X, y: totalHeight / 2 };
  const naturalWidth = nodeX + NAME_ROOM;

  useLayoutEffect(() => {
    setBoxWidths(labelRefs.current.map((el) => el?.offsetWidth ?? 0));
  }, [groups]);

  // Same technique as the design artifact: everything (SVG lines + HTML
  // label/leaf overlays) lives at a fixed natural pixel size, then the
  // whole rigid unit is scaled by CSS transform to fit the available
  // width. This keeps text/icons/lines all in proportion with each other
  // at any viewport size, instead of positions scaling via % while font
  // sizes stay fixed.
  const stageRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);

  useLayoutEffect(() => {
    const stage = stageRef.current;
    if (!stage || totalHeight === 0) return;

    const applyScale = () => {
      const available = stage.clientWidth;
      setScale(available > 0 ? Math.min(1.4, available / naturalWidth) : 1);
    };

    applyScale();
    const observer = new ResizeObserver(applyScale);
    observer.observe(stage);
    return () => observer.disconnect();
  }, [naturalWidth, totalHeight]);

  if (totalHeight === 0) return null;

  return (
    <div
      ref={stageRef}
      className="w-full max-w-[600px] overflow-visible"
      style={{ height: totalHeight * scale }}
      aria-hidden="true"
    >
      <div
        className="pointer-events-none relative origin-top-left text-accent"
        style={{ width: naturalWidth, height: totalHeight, transform: `scale(${scale})` }}
      >
        <svg
          width={naturalWidth}
          height={totalHeight}
          viewBox={`0 0 ${naturalWidth} ${totalHeight}`}
          className="absolute inset-0 overflow-visible"
        >
          <circle cx={root.x} cy={root.y} r={4} className="tree-root-dot" />

          {groups.map((g, gi) => {
            const boxWidth = boxWidths?.[gi];
            if (boxWidth === undefined) return null;
            const trunkEnd: Point = { x: g.branch.x - boxWidth, y: g.branch.y };
            const trunkLen = dist(root, trunkEnd);

            return (
              <g key={g.title}>
                <line x1={root.x} y1={root.y} x2={trunkEnd.x} y2={trunkEnd.y} className="tree-wire" />
                <line
                  x1={root.x}
                  y1={root.y}
                  x2={trunkEnd.x}
                  y2={trunkEnd.y}
                  className="tree-line-flow"
                  style={{ ["--flow-dist" as string]: trunkLen, strokeDasharray: `${trunkLen}` }}
                />

                {g.nodes.map((n) => {
                  const twigLen = dist(g.branch, n.point);
                  return (
                    <g key={n.name}>
                      <line x1={g.branch.x} y1={g.branch.y} x2={n.point.x} y2={n.point.y} className="tree-wire" />
                      <line
                        x1={g.branch.x}
                        y1={g.branch.y}
                        x2={n.point.x}
                        y2={n.point.y}
                        className="tree-line-flow tree-twig"
                        style={{ ["--flow-dist" as string]: twigLen, strokeDasharray: `${twigLen}` }}
                      />
                    </g>
                  );
                })}
              </g>
            );
          })}
        </svg>

        {groups.map((g, gi) => (
          <span
            key={g.title}
            ref={(el) => {
              labelRefs.current[gi] = el;
            }}
            className="tree-group-box absolute -translate-x-full -translate-y-1/2"
            style={{ left: g.branch.x, top: g.branch.y }}
          >
            {g.title}
          </span>
        ))}

        {groups.flatMap((g) => g.nodes).map((n) => (
          <TreeLeaf key={n.name} node={n} />
        ))}
      </div>
    </div>
  );
}

function TreeLeaf({ node }: { node: TreeNode }) {
  const { Icon, color } = getTechIconInfo(node.name);
  return (
    <span
      className="absolute flex -translate-y-1/2 items-center gap-1.5"
      style={{ left: node.point.x, top: node.point.y }}
    >
      <span
        className="tree-leaf-dot flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-[0.65rem]"
        style={{ color }}
      >
        <Icon />
      </span>
      <span className="tree-leaf-name whitespace-nowrap text-xs text-text-dim">{node.name}</span>
    </span>
  );
}
