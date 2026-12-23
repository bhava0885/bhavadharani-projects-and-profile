import { createFileRoute } from "@tanstack/react-router";

import { Hero } from "@/components/portfolio/hero";
import { Projects } from "@/components/portfolio/projects";
import { Contact, Footer, Resume } from "@/components/portfolio/resume-contact";
import { About, Education, Experience, Skills } from "@/components/portfolio/sections";
import { SiteNav } from "@/components/portfolio/site-nav";

const title = "N Bhavadharani — Aspiring Data Analyst | AI & DS Student";
const description =
  "Portfolio of N Bhavadharani, an Artificial Intelligence and Data Science student at Prathyusha Engineering College: projects, skills, education, resume and contact.";

// The home route ships no og:image, so serve-time hosting can inject the
// project's social preview (explicit og:image or latest screenshot).
export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "profile" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="min-h-screen overflow-x-clip">
      <SiteNav />
      <main>
        <Hero />
        <About />
        <Education />
        <Skills />
        <Experience />
        <Projects />
        <Resume />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
