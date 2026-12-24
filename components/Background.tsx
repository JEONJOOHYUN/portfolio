import { Fragment } from "react";
import { portfolioData } from "@/data/portfolio";
import { Records } from "@/components/Records";
import { Section } from "@/components/Section";

/** The three short closing sections, the same on / and /pdf: how I work, school and awards, skills. */
export function Background() {
  const { sections, work, school, skills } = portfolioData;

  return (
    <>
      <Section info={sections.work}>
        <div className="flex flex-col gap-3.5">
          {work.map((item) => (
            <div key={item.title} className="flex flex-wrap gap-x-7 gap-y-0.5">
              <h3 className="flex-[1_1_16.25rem] text-[1.0625rem] leading-[27px] font-bold">{item.title}</h3>
              <p className="flex-[1.7_1_26.25rem] leading-[1.65] text-pretty text-ink-soft">{item.body}</p>
            </div>
          ))}
        </div>
      </Section>
      <Section info={sections.school}>
        <Records rows={school} />
      </Section>
      <Section info={sections.skills}>
        <dl className="grid grid-cols-[auto_minmax(0,1fr)] gap-x-7 gap-y-2.5 leading-[27px]">
          {skills.map((group) => (
            <Fragment key={group.label}>
              <dt className="whitespace-nowrap text-ink-soft">{group.label}</dt>
              <dd className="text-pretty">{group.items.join(", ")}</dd>
            </Fragment>
          ))}
        </dl>
      </Section>
    </>
  );
}
