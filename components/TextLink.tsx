import type { PageLink } from "@/data/portfolio";

/** Underlined text link, 44px tall. `showUrl` prints the address too, for paper (/pdf). */
export const LINK_CLASS =
  "inline-flex min-h-11 items-center font-semibold whitespace-nowrap underline decoration-1 underline-offset-[5px] hover:text-accent";

export function TextLink({ link, showUrl = false }: { link: PageLink; showUrl?: boolean }) {
  const external = link.url.startsWith("http");
  if (showUrl)
    return (
      <span className="inline-flex min-h-8 min-w-0 flex-wrap items-center gap-x-2">
        <span className="shrink-0 text-ink-soft">{link.label}</span>
        <a href={link.url} className="min-w-0 font-semibold underline decoration-1 underline-offset-4 hover:text-accent">
          {link.url.replace(/^(mailto:|https:\/\/(www\.)?)/, "")}
        </a>
      </span>
    );
  return (
    <a
      href={link.url}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
      className={LINK_CLASS}
    >
      {link.label}
    </a>
  );
}
