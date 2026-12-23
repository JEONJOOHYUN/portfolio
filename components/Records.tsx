import type { RecordRow } from "@/data/portfolio";

/** Year · name · note, one line each where it fits. */
export function Records({ rows }: { rows: RecordRow[] }) {
  return (
    <ul>
      {rows.map((row) => (
        <li key={row.title} className="flex flex-wrap gap-x-7 pb-2.5 leading-[27px] last:pb-0">
          <span className="flex-[0_0_4.75rem] whitespace-nowrap text-ink-soft">{row.year}</span>
          <span className="flex min-w-0 flex-[1_1_13rem] flex-wrap gap-x-7">
            <span className="flex-[1_1_20rem] font-bold text-balance">{row.title}</span>{" "}
            <span className="flex-[1_1_16.25rem] text-balance text-ink-soft">{row.note}</span>
          </span>
        </li>
      ))}
    </ul>
  );
}
