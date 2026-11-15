import { ArrowUpRight } from "lucide-react";
import { contact } from "@/content/portfolio";
import { Reveal, SplitText } from "./Reveal";

export function ContactFooter() {
  return (
    <footer id="contact" className="border-t border-border px-6 pb-10 pt-24 md:px-10 md:pt-36">
      <Reveal>
        <p className="eyebrow mb-8">05 — Contact</p>
      </Reveal>
      <SplitText as="h2" className="display-hero max-w-[11ch]" text="Let’s build something iconic." />

      <div className="mt-16 grid gap-10 md:mt-24 md:grid-cols-12">
        <Reveal className="md:col-span-8">
          <a
            href={`mailto:${contact.email}`}
            className="link-underline group inline-flex items-center gap-3 break-all font-heavy text-2xl sm:text-4xl md:text-5xl"
          >
            {contact.email}
            <ArrowUpRight className="h-8 w-8 shrink-0 transition-transform duration-500 group-hover:-translate-y-1 group-hover:translate-x-1 md:h-10 md:w-10" />
          </a>
        </Reveal>
        <Reveal delay={150} className="flex flex-col gap-4 md:col-span-4 md:items-end">
          <a
            href={contact.linkedin}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-border px-6 py-3 text-sm uppercase tracking-[0.14em] transition-colors hover:bg-foreground hover:text-background"
          >
            LinkedIn <ArrowUpRight className="h-4 w-4" />
          </a>
          <span className="eyebrow">{contact.location}</span>
        </Reveal>
      </div>

      <div className="mt-24 flex flex-col justify-between gap-4 border-t border-border pt-6 text-xs text-muted-foreground sm:flex-row">
        <span>© {new Date().getFullYear()} Rimsha Khan</span>
        <span className="flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-pop-pink" />
          <span className="h-2 w-2 rounded-full bg-pop-blue" />
          <span className="h-2 w-2 rounded-full bg-pop-yellow" />
          <span className="h-2 w-2 rounded-full bg-pop-red" />
        </span>
      </div>
    </footer>
  );
}
