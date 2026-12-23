import { portfolioData } from "@/data/portfolio";

export function Hero() {
  const { hero } = portfolioData;

  return (
    <div className="flex flex-col gap-4.5 pt-12 pb-11">
      <h1 className="animate-rise text-[clamp(min(2.125rem,8.8vw),4.2vw,3.375rem)] leading-[1.2] font-semibold tracking-[-0.035em]">
        {hero.title.map((line) => (
          <span key={line} className="block">
            {line}{" "}
          </span>
        ))}
      </h1>
      <p style={{ animationDelay: "80ms" }} className="animate-rise text-lg leading-[1.7] text-ink-soft">
        {hero.intro.map((line) => (
          <span key={line} className="block text-balance">
            {line}{" "}
          </span>
        ))}
      </p>
    </div>
  );
}
