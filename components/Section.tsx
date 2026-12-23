import type { ReactNode } from "react";
import type { SectionInfo } from "@/data/portfolio";

/** A ruled row: the section name in a 160px column, its content beside it, stacked where the two do not fit. */
export function Section({ info, children }: { info: SectionInfo; children: ReactNode }) {
  return (
    <section id={info.id} className="flex flex-wrap gap-x-12 gap-y-3 border-t border-line py-8">
      <h2 data-reveal className="flex-[0_0_10rem] text-[0.9375rem] leading-[27px] font-semibold text-ink-soft">
        {info.title}
      </h2>
      <div data-reveal className="min-w-0 flex-[1_1_35rem]">
        {children}
      </div>
    </section>
  );
}
