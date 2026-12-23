import { portfolioData } from "@/data/portfolio";
import { Section } from "@/components/Section";

const PARTS = ["situation", "decision", "result"] as const;

/** Problem → decision → result. Opening and closing move like the maple dashboard's Reveal (globals.css `.story`). The first one starts open; /pdf opens all, and so does printing (globals.css). */
export function Stories({ openAll = false }: { openAll?: boolean }) {
  const { stories, storyLabels, sections } = portfolioData;

  return (
    <Section info={sections.stories}>
      {stories.map((story, i) => (
        <details
          key={story.title}
          open={openAll || i === 0}
          data-still={openAll || i === 0 || undefined}
          className="story break-inside-avoid border-line not-first:border-t"
        >
          <summary className={`relative cursor-pointer py-[13px] pl-6 text-lg leading-normal font-bold tracking-[-0.01em] ${i === 0 ? "pt-0" : ""}`}>
            <h3 className="text-balance">{story.title}</h3>
          </summary>
          <div className="story-room">
            <div className="grid grid-cols-[repeat(auto-fit,minmax(min(13.125rem,100%),1fr))] gap-x-7 gap-y-3 pt-0.5 pb-5 pl-6">
              {PARTS.map((part) => (
                <div key={part}>
                  <h4 className={`mb-0.5 text-sm font-semibold ${part === "result" ? "text-accent" : "text-ink-soft"}`}>
                    {storyLabels[part]}
                  </h4>
                  <p className={`leading-[1.65] text-pretty ${part === "result" ? "" : "text-ink-soft"}`}>{story[part]}</p>
                </div>
              ))}
            </div>
          </div>
        </details>
      ))}
    </Section>
  );
}
