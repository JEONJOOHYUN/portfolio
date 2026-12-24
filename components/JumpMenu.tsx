"use client";

import { useCallback, useEffect, useRef, useState } from "react";

/** Where the "current section" line sits: 35% down the screen, at most 400px (above the second section of an unscrolled page). */
const readingLine = () => Math.min(innerHeight * 0.35, 400);

/**
 * Section menu: one sticky row at the top, a sticky column on the right from 1240px (`wide`).
 *
 * Which link is lit is worked out here, not with :target-current. On a tall screen the last
 * sections can never reach the top, so pressing one would light its neighbour; a pressed link
 * therefore stays lit until the reader scrolls away. While scrolling, the line that picks the
 * section slides down to the bottom of the screen over the last stretch, so every section gets its turn.
 *
 * Links are plain <a href="/#…">: next/link does not scroll to a hash when coming from /pdf.
 */
export function JumpMenu({ links }: { links: { id: string; label: string }[] }) {
  const [active, setActive] = useState(links[0].id);
  const listRef = useRef<HTMLUListElement>(null);
  const pressed = useRef<{ id: string; arrived: boolean } | null>(null);

  const measure = useCallback(() => {
    const root = document.documentElement;
    const max = root.scrollHeight - innerHeight;
    const pick = pressed.current;
    if (pick) {
      const top = document.getElementById(pick.id)!.getBoundingClientRect().top + scrollY;
      const goal = Math.min(max, Math.max(0, top - parseFloat(getComputedStyle(root).scrollPaddingTop)));
      if (Math.abs(scrollY - goal) < 4) pick.arrived = true;
      else if (pick.arrived) pressed.current = null;
      if (pressed.current) return;
    }
    const below = innerHeight - readingLine();
    const stretch = Math.min(max, below);
    const slide = stretch > 0 ? 1 - Math.min(max - scrollY, stretch) / stretch : 0;
    // squared: the line mostly moves at the very end, so a nudge after a jump does not skip ahead
    const line = readingLine() + below * slide ** 2;
    const passed = links.filter((link) => document.getElementById(link.id)!.getBoundingClientRect().top <= line);
    setActive((passed.at(-1) ?? links[0]).id);
  }, [links]);

  const press = useCallback(
    (id: string) => {
      pressed.current = { id, arrived: false };
      setActive(id);
      // already there: no scroll event will come to say so
      requestAnimationFrame(measure);
    },
    [measure],
  );

  useEffect(() => {
    const known = (hash: string) => links.find((link) => `#${link.id}` === hash)?.id;
    let frame = 0;
    const queue = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(measure);
    };
    // scrolling stopped somewhere else: the reader took over (wheel, keys, scrollbar) before the jump got there
    const settle = () => {
      measure();
      if (pressed.current && !pressed.current.arrived) {
        pressed.current = null;
        measure();
      }
    };
    const onHash = () => {
      const id = known(location.hash);
      if (id) press(id);
    };

    // Next.js resets the scroll position after hydration, which undoes the browser's own jump
    // when arriving at /#… from /pdf, so do it again. "instant": "auto" would follow the smooth CSS.
    const first = known(location.hash);
    const arrive = setTimeout(() => {
      if (!first) return;
      document.getElementById(first)?.scrollIntoView({ behavior: "instant", block: "start" });
      press(first);
    }, 150);

    queue();
    addEventListener("scroll", queue, { passive: true });
    addEventListener("resize", queue);
    addEventListener("hashchange", onHash);
    addEventListener("scrollend", settle);
    return () => {
      clearTimeout(arrive);
      cancelAnimationFrame(frame);
      removeEventListener("scroll", queue);
      removeEventListener("resize", queue);
      removeEventListener("hashchange", onHash);
      removeEventListener("scrollend", settle);
    };
  }, [links, measure, press]);

  // very narrow phones: the row itself scrolls, so bring the lit link into it
  useEffect(() => {
    const list = listRef.current;
    const link = list?.querySelector<HTMLElement>("[aria-current]");
    if (!list || !link || list.scrollWidth <= list.clientWidth) return;
    const box = link.getBoundingClientRect();
    const frame = list.getBoundingClientRect();
    list.scrollBy({ left: box.left + box.width / 2 - (frame.left + frame.width / 2) });
  }, [active]);

  return (
    <nav
      aria-label="구역 이동"
      // 300px on wide screens = the height of <Hero/>, so the column starts at the first rule
      className="jump sticky top-0 z-10 -mx-6 mt-3 bg-page px-6 print:hidden wide:top-(--section-top) wide:col-start-2 wide:row-start-2 wide:mx-0 wide:mt-[300px] wide:self-start wide:border-l wide:border-line wide:px-0 wide:pl-4"
    >
      <ul
        ref={listRef}
        className="flex max-w-[420px] justify-between gap-3 overflow-x-auto text-sm [scrollbar-width:none] wide:flex-col wide:gap-0 wide:overflow-visible"
      >
        {links.map((link) => (
          <li key={link.id} className="shrink-0">
            <a
              href={`/#${link.id}`}
              onClick={() => press(link.id)}
              data-label={link.label}
              aria-current={active === link.id ? "location" : undefined}
              className="inline-flex min-h-11 flex-col justify-center whitespace-nowrap text-ink-soft hover:text-ink focus-visible:-outline-offset-2 aria-[current]:font-bold aria-[current]:text-accent"
            >
              {link.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
