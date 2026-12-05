// Chrome may break a line before or after "·" and "~" even under word-break: keep-all, because they are not
// Hangul, so "삭제" could end a line and "·탈퇴" start the next. U+2060 (word joiner) removes those break points:
// a short run such as "등록·교체·삭제·탈퇴." stays whole, a longer one can still break after a dot but never
// before it. A spaced " · " keeps the dot on the first line with a no-break space before it.
const WJ = "⁠";
const NBSP = " ";
/** A run this short (in characters) fits a 320px line even in a heading, so it is not broken at all. */
const WHOLE = 12;

export function glue(text: string): string {
  return text
    .replace(/ ([·~])(?= )/g, `${NBSP}$1`)
    .replace(/\S+/g, (run) => {
      if (!/[^·~][·~]/.test(run)) return run;
      const whole = [...run].length <= WHOLE;
      return run.replace(/(?<=[^·~])([·~])(?=([^·~]?))/g, (mark, _m, next: string) =>
        whole && next ? `${WJ}${mark}${WJ}` : `${WJ}${mark}`
      );
    });
}

/** Every string in `data` glued, except addresses and file paths. */
export function glueAll<T>(data: T): T {
  if (typeof data === "string") return (/^(https?:|\/|mailto:)/.test(data) ? data : glue(data)) as T;
  if (Array.isArray(data)) return data.map(glueAll) as T;
  if (data && typeof data === "object")
    return Object.fromEntries(Object.entries(data).map(([k, v]) => [k, glueAll(v)])) as T;
  return data;
}
