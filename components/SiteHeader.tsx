import type { ReactNode } from "react";
import Image from "next/image";
import { portfolioData } from "@/data/portfolio";
import { TextLink } from "@/components/TextLink";
import { ThemeToggle } from "@/components/ThemeToggle";

/** Photo and name on the left, contact links on the right. `children` go after the links; `showUrls` is for /pdf. */
export function SiteHeader({ children, showUrls = false }: { children?: ReactNode; showUrls?: boolean }) {
  const { profile } = portfolioData;

  return (
    <header className="flex flex-wrap items-center justify-between gap-x-3 text-[0.9375rem] wide:col-start-1">
      <span className="inline-flex items-center gap-3 text-base font-bold">
        <Image
          src={profile.photo}
          alt=""
          width={48}
          height={48}
          loading="eager"
          className="image-edge size-12 rounded-full object-cover object-top"
        />
        {profile.name}
      </span>
      <div className="flex flex-wrap items-center gap-x-4 min-[390px]:gap-x-5 sm:gap-x-6">
        {profile.links.map((link) => (
          <TextLink key={link.label} link={link} showUrl={showUrls} />
        ))}
        {children}
        {/* the icon, not its 44px box, ends on the column edge and sits one gap from the last link */}
        <span className="-mx-[13px] print:hidden">
          <ThemeToggle />
        </span>
      </div>
    </header>
  );
}
