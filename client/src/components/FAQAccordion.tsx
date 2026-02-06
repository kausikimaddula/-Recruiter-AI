"use client";

import { useId, useMemo, useState } from "react";

export type FAQItem = {
  q: string;
  a: string;
};

export function FAQAccordion({ items }: { items: FAQItem[] }) {
  const baseId = useId();
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const ids = useMemo(() => {
    return items.map((_, i) => ({
      buttonId: `${baseId}-btn-${i}`,
      panelId: `${baseId}-panel-${i}`,
    }));
  }, [baseId, items]);

  return (
    <div className="space-y-3">
      {items.map((item, i) => {
        const isOpen = openIndex === i;
        const { buttonId, panelId } = ids[i]!;

        return (
          <div
            key={item.q}
            className="rounded-2xl border border-black/10 bg-white p-4 shadow-sm dark:border-white/10 dark:bg-[color:var(--ra-dark-secondary-bg)]"
          >
            <button
              id={buttonId}
              type="button"
              className="flex w-full items-center justify-between gap-4 text-left"
              aria-expanded={isOpen}
              aria-controls={panelId}
              onClick={() => setOpenIndex(isOpen ? null : i)}
            >
              <span className="text-base font-semibold text-black dark:text-white">
                {item.q}
              </span>
              <span
                className={
                  "grid size-8 place-items-center rounded-full border border-black/10 bg-[color:var(--ra-light-secondary)] text-black transition dark:border-white/15 dark:bg-black/30 dark:text-white " +
                  (isOpen ? "rotate-45" : "rotate-0")
                }
                aria-hidden="true"
              >
                +
              </span>
            </button>
            <div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              className={
                "grid transition-[grid-template-rows,opacity] duration-300 " +
                (isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0")
              }
            >
              <div className="overflow-hidden">
                <p className="mt-3 text-sm leading-7 text-[color:var(--ra-muted)] dark:text-[color:var(--ra-dark-secondary)]">
                  {item.a}
                </p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
