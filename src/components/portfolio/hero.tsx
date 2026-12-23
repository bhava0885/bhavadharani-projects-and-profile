import { ArrowRight, Download, Mail } from "lucide-react";

import { Button } from "@/components/ui/button";
import { profile } from "@/lib/portfolio";

import { GithubIcon, LinkedinIcon } from "./brand";

const facts = [
  { value: "3rd Year", label: "AI & Data Science" },
  { value: "7.9 / 10", label: "Current CGPA" },
  { value: "2028", label: "Expected graduation" },
];

const chips = [
  { label: "Python", className: "top-[8%] left-[2%]" },
  { label: "SQL", className: "top-[20%] right-[0%] [animation-delay:-2s]" },
  { label: "React.js", className: "bottom-[18%] left-[-2%] [animation-delay:-4s]" },
  { label: "MongoDB", className: "bottom-[6%] right-[6%] [animation-delay:-1s]" },
];

export function Hero() {
  return (
    <section id="top" className="bg-gradient-hero relative overflow-hidden">
      <div className="mx-auto grid max-w-6xl items-center gap-14 px-5 pt-32 pb-20 sm:px-8 md:pt-40 md:pb-28 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)]">
        <div className="animate-in fade-in slide-in-from-bottom-4 duration-700">
          <p className="border-primary/20 bg-card/70 text-primary shadow-soft inline-flex items-center gap-2 rounded-full border px-4 py-1.5 text-xs font-semibold tracking-wide backdrop-blur-sm">
            <span className="bg-primary size-1.5 rounded-full" />
            {profile.title}
          </p>
          <h1 className="font-display mt-6 text-5xl leading-[1.02] font-medium tracking-tight text-balance sm:text-6xl md:text-7xl">
            N <span className="text-gradient">Bhavadharani</span>
          </h1>
          <p className="text-muted-foreground mt-6 max-w-xl text-base leading-relaxed sm:text-lg">
            {profile.intro}
          </p>

          <div className="mt-9 flex flex-wrap gap-3">
            <Button asChild variant="hero" size="pill">
              <a href="#projects">
                View My Projects
                <ArrowRight />
              </a>
            </Button>
            <Button asChild variant="soft" size="pill">
              <a href="#contact">
                <Mail />
                Contact Me
              </a>
            </Button>
            <Button asChild variant="soft" size="pill">
              <a href={profile.resumeHref} download={profile.resumeFile}>
                <Download />
                Download Resume
              </a>
            </Button>
          </div>

          <div className="mt-8 flex items-center gap-3">
            <a
              href={profile.github}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub profile"
              className="border-border bg-card/70 text-foreground hover:border-primary/50 hover:text-primary inline-flex size-11 items-center justify-center rounded-full border transition-all hover:-translate-y-0.5"
            >
              <GithubIcon className="size-5" />
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn profile"
              className="border-border bg-card/70 text-foreground hover:border-primary/50 hover:text-primary inline-flex size-11 items-center justify-center rounded-full border transition-all hover:-translate-y-0.5"
            >
              <LinkedinIcon className="size-[1.1rem]" />
            </a>
            <span className="bg-border h-px w-10" />
            <span className="text-muted-foreground text-sm">{profile.location}</span>
          </div>
        </div>

        <div
          aria-hidden="true"
          className="animate-in fade-in zoom-in-95 relative mx-auto hidden aspect-square w-full max-w-md duration-1000 sm:block"
        >
          <div className="border-primary/20 animate-spin-slow absolute inset-0 rounded-full border border-dashed motion-reduce:animate-none" />
          <div className="border-primary/15 absolute inset-[9%] rounded-full border" />
          <div className="bg-gradient-primary shadow-elegant absolute inset-[19%] flex items-center justify-center rounded-[2.75rem] rotate-3">
            <div className="border-primary-foreground/25 absolute inset-3 rounded-[2.1rem] border" />
            <span className="font-display text-primary-foreground -rotate-3 text-8xl font-medium tracking-tighter md:text-9xl">
              NB
            </span>
          </div>
          {chips.map((chip) => (
            <span
              key={chip.label}
              className={`border-border bg-card text-foreground shadow-soft animate-float absolute rounded-full border px-4 py-2 text-sm font-semibold motion-reduce:animate-none ${chip.className}`}
            >
              {chip.label}
            </span>
          ))}
        </div>
      </div>

      <div className="mx-auto max-w-6xl px-5 pb-16 sm:px-8">
        <ul className="border-border bg-card/70 shadow-soft grid divide-y rounded-3xl border backdrop-blur-sm sm:grid-cols-3 sm:divide-x sm:divide-y-0">
          {facts.map((fact) => (
            <li key={fact.label} className="border-border px-6 py-5">
              <p className="font-display text-2xl font-medium tracking-tight">{fact.value}</p>
              <p className="text-muted-foreground mt-1 text-sm">{fact.label}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
