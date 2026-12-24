import Image from "next/image";
import type { Project } from "@/data/portfolio";
import { preloadProjectImages } from "@/components/ProjectModal";

/**
 * Screenshot on top, text below; on phones the two sit side by side. The whole card opens the
 * details: the button's ::after covers it, so the heading and lines stay plain text around one button.
 */
export function ProjectCard({ project, onOpen }: { project: Project; onOpen: (project: Project) => void }) {
  return (
    <article
      // warm the modal images on intent (pointerenter also fires on touch-down)
      onPointerEnter={() => preloadProjectImages(project)}
      onFocus={() => preloadProjectImages(project)}
      className="group relative flex min-w-0 items-center gap-3 rounded-lg transition-[scale] duration-200 ease-out active:scale-[0.98] sm:flex-col sm:items-stretch sm:gap-3"
    >
      <div className="image-edge-over relative aspect-video w-25 shrink-0 overflow-hidden rounded-lg sm:w-full">
        <Image
          src={project.image}
          alt=""
          fill
          sizes="(min-width: 640px) 340px, 100px"
          className="object-cover object-top transition-[scale] duration-300 ease-out group-hover:scale-[1.03]"
        />
      </div>
      <div className="flex min-w-0 flex-1 flex-col text-[0.9375rem] leading-[1.6]">
        <h3 className="mb-0.5 text-[1.0625rem] font-bold">{project.title}</h3>
        <p className="text-ink-soft">
          <span className="block text-balance">{project.what} </span>
          <span className="block">{project.meta} </span>
        </p>
        <p className="mt-1.5 text-balance">{project.part}</p>
        <p className="mt-1.5 text-sm leading-[1.6] text-ink-soft">{project.mainStack.join(", ")}</p>
        <button
          type="button"
          onClick={() => onOpen(project)}
          aria-label={`${project.title} 자세히 보기`}
          className="mt-1.5 w-fit cursor-pointer font-semibold underline decoration-1 underline-offset-[5px] outline-none group-hover:text-accent after:absolute after:-inset-1.5 after:rounded-xl focus-visible:after:outline-2 focus-visible:after:outline-ink sm:mt-auto sm:pt-1.5"
        >
          자세히 보기
        </button>
      </div>
    </article>
  );
}
