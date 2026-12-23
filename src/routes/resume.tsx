import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, Download } from "lucide-react";

import { Logo } from "@/components/portfolio/brand";
import { Button } from "@/components/ui/button";
import { profile } from "@/lib/portfolio";

const title = "Resume — N Bhavadharani";
const description =
  "View the resume of N Bhavadharani, an Artificial Intelligence and Data Science student, or download it as a PDF.";

export const Route = createFileRoute("/resume")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "profile" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: ResumePage,
});

// The resume is shown as a prebuilt picture of the PDF page: browsers and
// extensions that block built-in PDF viewers still display it.
function ResumePage() {
  return (
    <div className="bg-muted/60 min-h-screen">
      <header className="border-border/70 bg-background/85 shadow-soft sticky top-0 z-10 border-b backdrop-blur-lg">
        <div className="mx-auto grid max-w-4xl grid-cols-[minmax(0,1fr)_auto] items-center gap-3 px-5 py-3 sm:px-8">
          <div className="flex min-w-0 items-center gap-3">
            <Logo className="shrink-0" />
            <h1 className="font-display truncate text-lg font-medium tracking-tight">
              {profile.name} · Resume
            </h1>
          </div>
          <div className="flex shrink-0 items-center gap-2">
            <Button asChild variant="soft" className="hidden rounded-full sm:inline-flex">
              <Link to="/">
                <ArrowLeft />
                Portfolio
              </Link>
            </Button>
            <Button asChild variant="hero" className="rounded-full">
              <a href={profile.resumeHref} download={profile.resumeFile}>
                <Download />
                Download PDF
              </a>
            </Button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-4xl px-3 py-6 sm:px-8 sm:py-10">
        <img
          src={profile.resumeImage}
          alt={`Resume of ${profile.name}: profile summary, education, technical skills, projects, internship and certifications`}
          width={1406}
          height={1988}
          fetchPriority="high"
          className="border-border shadow-elegant h-auto w-full rounded-xl border bg-white"
        />
        <p className="text-muted-foreground mt-6 text-center text-sm">
          Prefer the file?{" "}
          <a
            href={profile.resumeHref}
            download={profile.resumeFile}
            className="text-primary font-semibold underline-offset-4 hover:underline"
          >
            Download the resume as a PDF
          </a>
        </p>
      </main>
    </div>
  );
}
