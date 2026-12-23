import type { CSSProperties, ReactNode } from "react";
import type { Project } from "@/data/portfolio";
import { TextLink } from "@/components/TextLink";

/** Everything about one project below its title: the modal's body and the /pdf entry. `--i` staggers the modal's entrance. */
export function ProjectDetails({
  project,
  heading: Heading,
  showUrls = false,
}: {
  project: Project;
  heading: "h3" | "h4";
  showUrls?: boolean;
}) {
  const links = [
    project.githubUrl && { label: "GitHub", url: project.githubUrl },
    project.liveUrl && { label: project.liveLabel ?? "사이트 보기", url: project.liveUrl },
  ].filter((link) => !!link);
  const part = (title: string, body: ReactNode) => (
    <>
      <Heading className="mb-1 font-bold">{title}</Heading>
      {body}
    </>
  );
  const blocks: [string, ReactNode][] = [
    ["meta", <p key="p" className="text-ink-soft">{`${project.period}, ${project.team}`}</p>],
    ["overview", <p key="p">{project.overview}</p>],
    ["role", part("맡은 일", <p className="text-ink-soft">{project.role}</p>)],
    [
      "features",
      part(
        "만든 것",
        <ul className="flex list-disc flex-col gap-1.5 pl-4.5 text-ink-soft marker:text-ink-soft">
          {project.features.map((feature) => (
            <li key={feature}>{feature}</li>
          ))}
        </ul>,
      ),
    ],
    ["learnings", part("배운 점", <p className="text-ink-soft">{project.learnings}</p>)],
    ...(project.achievement
      ? ([["achievement", part("수상", <p className="text-ink-soft">{project.achievement}</p>)]] as [string, ReactNode][])
      : []),
    [
      "tech",
      part("쓴 기술", <p className="text-ink-soft">{project.techStack.map((t) => t.replaceAll(" ", "\u00a0")).join(", ")}</p>),
    ],
    [
      "links",
      <div key="links" className="flex flex-wrap gap-x-6 text-base">
        {links.map((link) => (
          <TextLink key={link.url} link={link} showUrl={showUrls} />
        ))}
      </div>,
    ],
  ];

  return blocks.map(([key, block], i) => (
    <div key={key} style={{ "--i": i } as CSSProperties} className="break-inside-avoid text-[0.9375rem] leading-[1.65] text-pretty last:break-before-avoid">
      {block}
    </div>
  ));
}
