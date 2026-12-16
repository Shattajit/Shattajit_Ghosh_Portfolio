"use client";

import { Certification } from "@/lib/types";
import { useStackReveal } from "@/hooks/useStackReveal";
import Reveal from "./Reveal";

// Same arrow-box used on the Project and Achievement cards.
function ArrowBadge() {
  return (
    <span className="flex h-[22px] w-[22px] shrink-0 items-center justify-center rounded-md border border-border text-xs text-text-dim transition-all group-hover:border-accent group-hover:text-accent">
      ↗
    </span>
  );
}

export default function Certifications({ items }: { items: Certification[] }) {
  const ref = useStackReveal<HTMLDivElement>();

  if (items.length === 0) return null;

  return (
    <section id="certifications" className="section-py bg-bg-alt">
      <div className="mx-auto max-w-5xl px-6">
        <Reveal>
          <p className="section-tag">06 · Certifications</p>
          <h2 className="section-title">Certifications &amp; Learning</h2>
        </Reveal>

        <div ref={ref} className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((c) => {
            const body = (
              <>
                <span className="flex items-start justify-between gap-2">
                  <strong className="text-[0.95rem] leading-snug text-text">{c.name}</strong>
                  {c.url && <ArrowBadge />}
                </span>
                <span className="text-sm text-accent-2">{c.issuer}</span>
                {c.status && (
                  <span className="mt-1 w-fit rounded-full border border-accent/30 bg-accent/10 px-3 py-1 font-mono text-xs text-accent">
                    {c.status}
                  </span>
                )}
              </>
            );

            return c.url ? (
              <a
                key={c.name}
                href={c.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-col gap-1.5 rounded-xl border border-border bg-surface p-5 opacity-0 transition-all hover:-translate-y-0.5 hover:border-accent/40"
              >
                {body}
              </a>
            ) : (
              <div
                key={c.name}
                className="flex flex-col gap-1.5 rounded-xl border border-border bg-surface p-5 opacity-0 transition-all hover:-translate-y-0.5 hover:border-accent/25"
              >
                {body}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
