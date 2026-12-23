import { Link } from "@tanstack/react-router";
import { Download, FileText, Mail, MapPin, Phone } from "lucide-react";

import { Button } from "@/components/ui/button";
import { navLinks, profile } from "@/lib/portfolio";

import { GithubIcon, LinkedinIcon, Logo } from "./brand";
import { ContactForm } from "./contact-form";
import { Reveal, SectionHeading } from "./reveal";

const resumeSections = [
  "Profile summary",
  "Education",
  "Technical skills",
  "Projects",
  "Internship",
  "Certifications",
];

export function Resume() {
  return (
    <section id="resume" className="mx-auto max-w-6xl px-5 py-20 sm:px-8 md:py-28">
      <Reveal className="border-border bg-card shadow-elegant grid overflow-hidden rounded-[2rem] border lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)]">
        <div className="p-8 sm:p-12">
          <p className="text-primary text-xs font-semibold tracking-[0.22em] uppercase">Resume</p>
          <h2 className="font-display mt-3 text-3xl font-medium tracking-tight text-balance sm:text-4xl md:text-5xl">
            Download my resume
          </h2>
          <p className="text-muted-foreground mt-4 max-w-md text-base leading-relaxed">
            A clean, single-column PDF that is easy to read and friendly to applicant tracking
            systems.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button asChild variant="hero" size="pill">
              <a href={profile.resumeHref} download={profile.resumeFile}>
                <Download />
                Download Resume (PDF)
              </a>
            </Button>
            <Button asChild variant="soft" size="pill">
              <Link to="/resume" target="_blank">
                <FileText />
                View Resume
              </Link>
            </Button>
          </div>
        </div>

        <div className="bg-secondary/70 border-border flex items-center justify-center border-t p-8 sm:p-12 lg:border-t-0 lg:border-l">
          <div className="bg-card shadow-soft border-border w-full max-w-xs -rotate-2 rounded-2xl border p-6 transition-transform duration-500 hover:rotate-0">
            <p className="font-display text-xl font-medium tracking-tight">{profile.name}</p>
            <p className="text-muted-foreground mt-0.5 text-xs">{profile.title}</p>
            <div className="bg-gradient-primary mt-4 h-0.5 w-12 rounded-full" />
            <ul className="mt-4 grid gap-2.5">
              {resumeSections.map((section) => (
                <li key={section} className="grid gap-1.5">
                  <span className="text-[0.7rem] font-semibold tracking-wider uppercase">
                    {section}
                  </span>
                  <span className="bg-muted h-1.5 rounded-full" />
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Reveal>
    </section>
  );
}

export function Contact() {
  const details = [
    { icon: Mail, label: "Email", value: profile.email, href: `mailto:${profile.email}` },
    { icon: Phone, label: "Phone", value: profile.phoneDisplay, href: profile.phoneHref },
    { icon: MapPin, label: "Location", value: profile.location },
  ];

  return (
    <section id="contact" className="bg-muted/60 border-border border-t">
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 md:py-28">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-16">
          <div>
            <SectionHeading
              eyebrow="Contact"
              title="Let's get in touch"
              description="Send me a message using the form, or reach me directly using the details below."
            />
            <ul className="mt-10 grid gap-4">
              {details.map((item, i) => (
                <li key={item.label}>
                  <Reveal
                    delay={i * 80}
                    className="grid grid-cols-[auto_minmax(0,1fr)] items-center gap-4"
                  >
                    <span className="bg-card text-primary border-border shadow-soft inline-flex size-12 items-center justify-center rounded-2xl border">
                      <item.icon className="size-5" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-muted-foreground text-xs font-medium tracking-wide uppercase">
                        {item.label}
                      </p>
                      {item.href ? (
                        <a
                          href={item.href}
                          className="hover:text-primary block font-semibold break-words transition-colors"
                        >
                          {item.value}
                        </a>
                      ) : (
                        <p className="font-semibold">{item.value}</p>
                      )}
                    </div>
                  </Reveal>
                </li>
              ))}
            </ul>
            <Reveal delay={200} className="mt-10 flex flex-wrap gap-3">
              <Button asChild variant="soft" size="pill">
                <a href={profile.github} target="_blank" rel="noreferrer">
                  <GithubIcon />
                  GitHub
                </a>
              </Button>
              <Button asChild variant="soft" size="pill">
                <a href={profile.linkedin} target="_blank" rel="noreferrer">
                  <LinkedinIcon />
                  LinkedIn
                </a>
              </Button>
            </Reveal>
          </div>

          <Reveal
            delay={100}
            className="border-border bg-card shadow-elegant rounded-[2rem] border p-6 sm:p-10"
          >
            <h3 className="font-display text-2xl font-medium tracking-tight">Send a message</h3>
            <div className="mt-6">
              <ContactForm />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="bg-navy text-navy-foreground">
      <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8">
        <div className="grid gap-10 md:grid-cols-[minmax(0,1fr)_auto] md:items-start">
          <div>
            <div className="flex items-center gap-3">
              <Logo />
              <span className="font-display text-xl font-medium tracking-tight">
                {profile.name}
              </span>
            </div>
            <p className="text-navy-foreground/65 mt-4 max-w-sm text-sm leading-relaxed">
              {profile.title}
            </p>
            <div className="mt-6 flex gap-3">
              <a
                href={profile.github}
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub profile"
                className="border-navy-foreground/20 hover:bg-navy-foreground hover:text-navy inline-flex size-11 items-center justify-center rounded-full border transition-colors"
              >
                <GithubIcon className="size-5" />
              </a>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn profile"
                className="border-navy-foreground/20 hover:bg-navy-foreground hover:text-navy inline-flex size-11 items-center justify-center rounded-full border transition-colors"
              >
                <LinkedinIcon className="size-[1.1rem]" />
              </a>
              <a
                href={`mailto:${profile.email}`}
                aria-label="Send an email"
                className="border-navy-foreground/20 hover:bg-navy-foreground hover:text-navy inline-flex size-11 items-center justify-center rounded-full border transition-colors"
              >
                <Mail className="size-5" />
              </a>
            </div>
          </div>
          <nav aria-label="Footer">
            <ul className="grid grid-cols-2 gap-x-10 gap-y-3 text-sm sm:grid-cols-4 md:grid-cols-2">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-navy-foreground/70 hover:text-lavender transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
        <div className="border-navy-foreground/10 text-navy-foreground/55 mt-12 flex flex-wrap justify-between gap-3 border-t pt-6 text-xs">
          <p>© {new Date().getFullYear()} {profile.name}. All rights reserved.</p>
          <p>{profile.location}</p>
        </div>
      </div>
    </footer>
  );
}
