import type { Metadata } from "next";
import { portfolioData, portfolioSource } from "@/data/portfolio";
import { Background } from "@/components/Background";
import { Hero } from "@/components/Hero";
import { Maple } from "@/components/Maple";
import { PdfPrintButton } from "@/components/PdfPrintButton";
import { ProjectDetails } from "@/components/ProjectDetails";
import { Records } from "@/components/Records";
import { Section } from "@/components/Section";
import { SiteHeader } from "@/components/SiteHeader";
import { Stories } from "@/components/Stories";
import { LINK_CLASS } from "@/components/TextLink";

export const metadata: Metadata = {
  title: `${portfolioSource.profile.name} 포트폴리오 (PDF)`,
  description: "모두 펼쳐 둔 인쇄 · PDF 용 포트폴리오입니다.",
};

/** The home page with nothing left to click: stories open, project details in place of cards, addresses written out. */
export default function PdfPage() {
  const { sections, projects, others } = portfolioData;

  return (
    <div className="pdf-page mx-auto max-w-[1080px]">
      <div className="mb-6 flex items-center justify-between print:hidden">
        {/* eslint-disable-next-line @next/next/no-html-link-for-pages -- same plain link as the section menu */}
        <a href="/" className={LINK_CLASS}>
          홈으로
        </a>
        <PdfPrintButton />
      </div>
      <SiteHeader showUrls />
      <main>
        <Hero />
        <Maple showUrls />
        <Stories openAll />
        <Section info={sections.projects}>
          <div className="flex max-w-[44rem] flex-col gap-10">
            {projects.map((project) => (
              <article key={project.id} className="flex flex-col gap-3.5">
                <div className="break-after-avoid">
                  <h3 className="text-xl font-bold">{project.title}</h3>
                  <p className="text-ink-soft">{project.what}</p>
                </div>
                <ProjectDetails project={project} heading="h4" showUrls />
              </article>
            ))}
          </div>
          <h3 className="mt-10 mb-2 text-[0.9375rem] leading-[27px] font-semibold text-ink-soft">{others.title}</h3>
          <Records rows={others.rows} />
        </Section>
        <Background />
      </main>
    </div>
  );
}
