import { ArrowUpRight, Clock } from "lucide-react";

import { profile, projects } from "@/lib/portfolio";
import { Button } from "@/components/ui/button";

import { GithubIcon } from "./brand";
import { Reveal, SectionHeading } from "./reveal";

export function Projects() {
  return (
    <section id="projects" className="bg-navy text-navy-foreground relative overflow-hidden">
      <div
        aria-hidden="true"
        className="bg-primary/30 absolute -top-40 right-0 size-[32rem] rounded-full blur-3xl"
      />
      <div className="relative mx-auto max-w-6xl px-5 py-20 sm:px-8 md:py-28">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading
            onNavy
            eyebrow="Projects"
            title="Things I have built"
            description="Five projects across web, backend and mobile development."
          />
          <Reveal>
            <Button asChild variant="onNavy" size="pill">
              <a href={profile.github} target="_blank" rel="noreferrer">
                <GithubIcon />
                GitHub Profile
              </a>
            </Button>
          </Reveal>
        </div>

        <ul className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-6">
          {projects.map((project, i) => (
            <li key={project.name} className={i < 2 ? "lg:col-span-3" : "lg:col-span-2"}>
              <Reveal delay={(i % 3) * 90} className="h-full">
                <article className="group border-navy-foreground/10 bg-navy-soft/70 hover:border-lavender/50 flex h-full flex-col rounded-3xl border p-6 backdrop-blur-sm transition-all duration-300 hover:-translate-y-1.5 sm:p-7">
                  <div className="flex items-center justify-between gap-4">
                    <span className="font-display text-lavender text-sm">
                      Project {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="bg-gradient-primary h-px flex-1 opacity-50" />
                  </div>
                  <h3 className="font-display mt-5 text-2xl font-medium tracking-tight text-balance">
                    {project.name}
                  </h3>
                  <p className="text-navy-foreground/70 mt-3 text-sm leading-relaxed">
                    {project.description}
                  </p>
                  <ul className="mt-5 flex flex-wrap gap-2" aria-label="Technologies">
                    {project.tech.map((tech) => (
                      <li
                        key={tech}
                        className="border-navy-foreground/15 bg-navy-foreground/5 rounded-full border px-3 py-1 text-xs font-medium"
                      >
                        {tech}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-auto flex flex-wrap gap-2 pt-7">
                    {project.links.map((link) => (
                      <a
                        key={link.href}
                        href={link.href}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={`${link.label} for ${project.name}`}
                        className={
                          link.kind === "github"
                            ? "bg-navy-foreground text-navy hover:bg-lavender inline-flex h-10 items-center gap-2 rounded-full px-4 text-sm font-semibold transition-colors"
                            : "border-navy-foreground/25 hover:border-lavender hover:text-lavender inline-flex h-10 items-center gap-1.5 rounded-full border px-4 text-sm font-semibold transition-colors"
                        }
                      >
                        {link.kind === "github" ? <GithubIcon className="size-4" /> : null}
                        {link.label}
                        {link.kind === "live" ? <ArrowUpRight className="size-4" /> : null}
                      </a>
                    ))}
                    {project.note ? (
                      <span className="text-navy-foreground/60 border-navy-foreground/15 inline-flex h-10 items-center gap-2 rounded-full border border-dashed px-4 text-sm">
                        <Clock className="size-4" />
                        {project.note}
                      </span>
                    ) : null}
                  </div>
                </article>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
