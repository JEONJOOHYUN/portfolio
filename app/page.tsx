import Link from "next/link";
import { portfolioData } from "@/data/portfolio";
import { Background } from "@/components/Background";
import { Hero } from "@/components/Hero";
import { JumpMenu } from "@/components/JumpMenu";
import { Maple } from "@/components/Maple";
import { Projects } from "@/components/Projects";
import { Records } from "@/components/Records";
import { RevealObserver } from "@/components/RevealObserver";
import { Section } from "@/components/Section";
import { SiteHeader } from "@/components/SiteHeader";
import { Stories } from "@/components/Stories";
import { LINK_CLASS } from "@/components/TextLink";

export default function Home() {
  const { sections, projects, others } = portfolioData;
  const links = Object.values(sections).flatMap(({ id, menu }) => (menu ? [{ id, label: menu }] : []));

  return (
    <div className="mx-auto max-w-[1080px] wide:grid wide:max-w-[1212px] wide:grid-cols-[minmax(0,1080px)_88px] wide:gap-x-11">
      <SiteHeader>
        <Link href="/pdf" className={LINK_CLASS}>
          PDF
        </Link>
      </SiteHeader>
      <JumpMenu links={links} />
      <main className="min-w-0 wide:col-start-1 wide:row-start-2">
        <Hero />
        <Maple />
        <Stories />
        <Section info={sections.projects}>
          <Projects projects={projects} />
          <h3 className="mt-7 mb-2 text-[0.9375rem] leading-[27px] font-semibold text-ink-soft">{others.title}</h3>
          <Records rows={others.rows} />
        </Section>
        <Background />
      </main>
      {/* last, so every [data-reveal] above exists when its effect runs */}
      <RevealObserver />
    </div>
  );
}
