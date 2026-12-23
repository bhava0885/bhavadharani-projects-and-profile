import {
  Award,
  Briefcase,
  Code,
  Database,
  Globe,
  GraduationCap,
  Sparkles,
  Target,
  Wrench,
} from "lucide-react";

import { certifications, education, internship, skillGroups } from "@/lib/portfolio";
import { cn } from "@/lib/utils";

import { Reveal, SectionHeading } from "./reveal";

const shell = "mx-auto max-w-6xl px-5 py-20 sm:px-8 md:py-28";
const card =
  "border-border bg-card shadow-soft rounded-3xl border transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-elegant";

export function About() {
  const points = [
    {
      icon: Sparkles,
      title: "Technology and programming",
      text: "An Artificial Intelligence and Data Science student interested in technology, programming and developing practical applications.",
    },
    {
      icon: Target,
      title: "Aiming for Data Analytics",
      text: "Working towards a career as a Data Analyst, with a keen interest in exploring data and solving problems.",
    },
    {
      icon: GraduationCap,
      title: "Always learning",
      text: "Willing to learn new technologies and keep building on a foundation in programming and database technologies.",
    },
  ];

  return (
    <section id="about" className={shell}>
      <div className="grid gap-12 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-16">
        <div>
          <SectionHeading eyebrow="About Me" title="A student building towards a career in data." />
          <Reveal delay={100}>
            <p className="text-muted-foreground mt-6 text-base leading-relaxed sm:text-lg">
              I am an Artificial Intelligence and Data Science student at Prathyusha Engineering
              College. I enjoy technology and programming, and I like turning what I learn into
              practical applications. My goal is to become a Data Analyst, and I am eager to learn
              new technologies along the way.
            </p>
          </Reveal>
        </div>
        <ul className="grid gap-4">
          {points.map((point, i) => (
            <li key={point.title}>
              <Reveal delay={i * 90} className={cn(card, "flex gap-4 p-6")}>
                <span className="bg-secondary text-primary inline-flex size-12 shrink-0 items-center justify-center rounded-2xl">
                  <point.icon className="size-5" />
                </span>
                <div className="min-w-0">
                  <h3 className="font-display text-xl font-medium tracking-tight">{point.title}</h3>
                  <p className="text-muted-foreground mt-1.5 text-sm leading-relaxed">
                    {point.text}
                  </p>
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function Education() {
  return (
    <section id="education" className="bg-muted/60 border-border border-y">
      <div className={shell}>
        <SectionHeading eyebrow="Education" title="Academic journey" />
        <ol className="border-primary/25 relative mt-12 ml-3 grid gap-6 border-l pl-8 sm:ml-4 sm:pl-10">
          {education.map((item, i) => (
            <li key={item.school} className="relative">
              <span
                className={cn(
                  "ring-background absolute top-7 -left-[calc(2rem+0.4rem)] size-3 rounded-full ring-4 sm:-left-[calc(2.5rem+0.4rem)]",
                  item.current ? "bg-primary" : "bg-lavender",
                )}
              />
              <Reveal
                delay={i * 90}
                className={cn(
                  card,
                  "grid gap-4 p-6 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-center sm:p-7",
                )}
              >
                <div className="min-w-0">
                  {item.current ? (
                    <p className="bg-secondary text-primary mb-3 inline-flex rounded-full px-3 py-1 text-xs font-semibold">
                      Currently studying
                    </p>
                  ) : null}
                  <h3 className="font-display text-xl font-medium tracking-tight sm:text-2xl">
                    {item.school}
                  </h3>
                  <p className="mt-1 text-sm font-medium">{item.detail}</p>
                  <p className="text-muted-foreground mt-1 text-sm">{item.meta}</p>
                </div>
                <div className="sm:text-right">
                  <p className="font-display text-gradient text-3xl font-medium tracking-tight">
                    {item.result}
                  </p>
                  <p className="text-muted-foreground text-xs font-medium tracking-wide uppercase">
                    {item.resultLabel}
                  </p>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

const skillIcons = { code: Code, globe: Globe, database: Database, wrench: Wrench };

export function Skills() {
  return (
    <section id="skills" className={shell}>
      <SectionHeading
        eyebrow="Technical Skills"
        title="Tools and languages I work with"
      />
      <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {skillGroups.map((group, i) => {
          const Icon = skillIcons[group.icon];
          return (
            <li key={group.title}>
              <Reveal delay={i * 80} className={cn(card, "h-full p-6")}>
                <span className="bg-gradient-primary text-primary-foreground inline-flex size-12 items-center justify-center rounded-2xl">
                  <Icon className="size-5" />
                </span>
                <h3 className="font-display mt-5 text-xl font-medium tracking-tight">
                  {group.title}
                </h3>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className="bg-secondary text-secondary-foreground rounded-full px-3 py-1.5 text-sm font-medium"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </Reveal>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

export function Experience() {
  return (
    <section id="experience" className="bg-muted/60 border-border border-y">
      <div className={shell}>
        <SectionHeading eyebrow="Internship & Certifications" title="Experience and learning" />
        <div className="mt-12 grid gap-5 lg:grid-cols-2">
          <Reveal className={cn(card, "p-7 sm:p-8")}>
            <div className="flex items-center gap-3">
              <span className="bg-gradient-primary text-primary-foreground inline-flex size-12 shrink-0 items-center justify-center rounded-2xl">
                <Briefcase className="size-5" />
              </span>
              <p className="text-primary text-xs font-semibold tracking-[0.2em] uppercase">
                Internship
              </p>
            </div>
            <h3 className="font-display mt-6 text-2xl font-medium tracking-tight">
              {internship.role}
            </h3>
            <dl className="mt-5 grid gap-3 text-sm sm:grid-cols-2">
              <div className="bg-muted rounded-2xl px-4 py-3">
                <dt className="text-muted-foreground text-xs font-medium tracking-wide uppercase">
                  Organization
                </dt>
                <dd className="mt-1 font-semibold">{internship.organization}</dd>
              </div>
              <div className="bg-muted rounded-2xl px-4 py-3">
                <dt className="text-muted-foreground text-xs font-medium tracking-wide uppercase">
                  Duration
                </dt>
                <dd className="mt-1 font-semibold">{internship.duration}</dd>
              </div>
            </dl>
          </Reveal>

          <Reveal delay={100} className={cn(card, "p-7 sm:p-8")}>
            <div className="flex items-center gap-3">
              <span className="bg-gradient-primary text-primary-foreground inline-flex size-12 shrink-0 items-center justify-center rounded-2xl">
                <Award className="size-5" />
              </span>
              <p className="text-primary text-xs font-semibold tracking-[0.2em] uppercase">
                Certifications
              </p>
            </div>
            <ul className="mt-6 grid gap-3">
              {certifications.map((cert) => (
                <li
                  key={cert.name}
                  className="bg-muted grid grid-cols-[auto_minmax(0,1fr)] items-center gap-4 rounded-2xl px-4 py-4"
                >
                  <span className="bg-card text-primary border-border rounded-full border px-3 py-1 text-xs font-bold tracking-wide">
                    {cert.issuer}
                  </span>
                  <span className="min-w-0 font-semibold">{cert.name}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
