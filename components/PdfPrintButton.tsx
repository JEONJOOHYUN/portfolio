"use client";

import { Printer } from "lucide-react";

export function PdfPrintButton() {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className="inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-full bg-ink pr-5 pl-4.5 text-[0.9375rem] font-semibold text-page transition-[scale] duration-200 hover:bg-ink/85 active:scale-[0.96]"
    >
      <Printer size={16} aria-hidden="true" />
      PDF로 저장
    </button>
  );
}
