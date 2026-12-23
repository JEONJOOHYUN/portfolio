import Image from "next/image";
import { portfolioData } from "@/data/portfolio";
import { Section } from "@/components/Section";
import { TextLink } from "@/components/TextLink";

/** The running service: what it is, three numbers with their basis, links, screenshot. */
export function Maple({ showUrls = false }: { showUrls?: boolean }) {
  const { maple, sections } = portfolioData;

  return (
    <Section info={sections.maple}>
      <div className="flex flex-wrap items-center gap-x-9 gap-y-6">
        <div className="flex min-w-0 flex-[1_1_18.75rem] flex-col gap-3.5">
          <div>
            <h3 className="text-2xl leading-[27px] font-bold tracking-[-0.02em]">{maple.title}</h3>
            <p className="mt-2.5 leading-[1.65] text-pretty text-ink-soft">{maple.description}</p>
          </div>
          <dl className="flex justify-between gap-2">
            {maple.stats.map((stat) => (
              <div key={stat.label} className="flex flex-col-reverse whitespace-nowrap">
                <dt className="text-sm leading-normal text-ink-soft">{stat.label}</dt>
                <dd className="text-[1.75rem] leading-tight font-semibold tracking-[-0.03em]">{stat.value}</dd>
              </div>
            ))}
          </dl>
          <p className="text-[0.8125rem] leading-[1.6] text-ink-soft">
            {maple.basis.map((line) => (
              <span key={line} className="block">
                {line}{" "}
              </span>
            ))}
          </p>
          <div className="flex flex-wrap gap-x-6">
            {maple.links.map((link) => (
              <TextLink key={link.label} link={link} showUrl={showUrls} />
            ))}
          </div>
        </div>
        <Image
          src={maple.image}
          alt={maple.imageAlt}
          width={1600}
          height={1000}
          loading="eager"
          sizes="(min-width: 816px) 470px, 100vw"
          className="image-edge h-auto w-full min-w-0 flex-[1.3_1_23.75rem] rounded-[10px]"
        />
      </div>
    </Section>
  );
}
