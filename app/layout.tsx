import type { Metadata } from "next";
import localFont from "next/font/local";
import "@/styles/globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";
import { CursorTrail } from "@/components/CursorTrail";
import { portfolioSource } from "@/data/portfolio";

const suit = localFont({
  variable: "--font-suit",
  src: "../fonts/SUIT/SUIT-Variable.woff2",
  weight: "100 900",
  display: "swap",
});

const plain = (lines: string[]) => lines.join(" ").replaceAll("\u00a0", " ");

export const metadata: Metadata = {
  title: `${portfolioSource.profile.name} | ${portfolioSource.profile.role}`,
  description: `${plain(portfolioSource.hero.title)} ${plain(portfolioSource.hero.intro)}`,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    // data-scroll-behavior: route changes jump to the top at once instead of following the smooth CSS
    <html lang="ko" suppressHydrationWarning data-scroll-behavior="smooth" className={`${suit.variable} antialiased`}>
      <body className="px-6 pt-6 pb-12 print:p-0">
        {/* the toggle (components/theme-transition.ts) switches every colour in one
            frame itself; next-themes' own disableTransitionOnChange would also cut
            the toggle's sun ↔ moon motion */}
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          {children}
          <CursorTrail />
        </ThemeProvider>
      </body>
    </html>
  );
}
