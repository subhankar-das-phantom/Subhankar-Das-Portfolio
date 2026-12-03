import Link from "next/link";
import { ArrowLeft, ExternalLink } from "lucide-react";
import { evora } from "@/data/projects";
import { ProjectCoverMotif } from "@/components/projects/ProjectCoverMotif";
import { ProjectTechStrip } from "@/components/projects/ProjectTechStrip";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "EVORA — Academic MERN Project",
  description:
    "Academic MERN event management project covering event discovery, atomic conditional seat allocation, QR-code ticket passes, and role-based admin dashboards.",
};

export default function EvoraCaseStudy() {
  return (
    <article className="py-12 sm:py-16 lg:py-20 bg-canvas">
      <div className="max-w-4xl mx-auto px-5 sm:px-8 space-y-14">
        <div>
          <Link
            href="/work"
            className="link-underline inline-flex items-center gap-1.5 text-xs font-mono text-ink-muted hover:text-brand min-h-[36px]"
          >
            <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Back to Selected Work</span>
          </Link>
        </div>

        <header className="space-y-5 border-b border-rule pb-8">
          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 font-mono text-xs text-ink-subtle">
            <span className="text-brand font-semibold">{evora.volumeMeta.volume}</span>
            <span>·</span>
            <span className="text-ink-muted font-medium">Academic Project</span>
            <span>·</span>
            <span>{evora.timeline}</span>
          </div>

          <h1 className="text-4xl sm:text-5xl font-semibold tracking-[-0.04em] text-ink">
            {evora.title}
          </h1>

          <p className="text-xl sm:text-2xl text-brand font-medium tracking-[-0.015em]">
            {evora.headline}
          </p>

          <p className="text-base text-ink-muted leading-relaxed max-w-2xl">
            {evora.summary} {evora.description}
          </p>

          <ProjectCoverMotif motif={evora.volumeMeta.motif} expanded />

          <div className="border border-rule-strong border-dashed rounded-[4px] bg-surface p-4 text-xs font-mono text-ink-muted">
            Scope Note: EVORA is an academic MERN project developed at RICIS Institutions to study modular architecture, concurrency-safe reservations, and QR ticketing—it is not a commercial product.
          </div>

          <ProjectTechStrip
            technologies={[
              ...evora.stack.frontend,
              ...evora.stack.backend,
              ...evora.stack.database,
              ...evora.stack.infrastructure,
            ]}
          />

          <div className="flex flex-wrap items-center gap-3 pt-2 font-mono text-xs">
            <a
              href={evora.links.live}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-tactile inline-flex items-center gap-2 px-4 py-2.5 bg-brand hover:bg-brand-hover text-inverse-fg rounded-[4px] font-medium min-h-[42px]"
            >
              <span>Open Live Demo</span>
              <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
            <a
              href={evora.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-tactile inline-flex items-center gap-2 px-4 py-2.5 bg-surface hover:bg-surface-muted text-ink border border-rule-strong rounded-[4px] font-medium min-h-[42px]"
            >
              <span>View GitHub</span>
              <ExternalLink className="w-3.5 h-3.5 opacity-70" aria-hidden="true" />
            </a>
          </div>
        </header>

        <section className="space-y-3">
          <div className="font-mono text-xs text-accent font-semibold">
            01 / Academic Context
          </div>
          <h2 className="text-2xl font-semibold tracking-tight text-ink">
            Modular MERN Architecture &amp; Concurrency Safety
          </h2>
          <p className="text-sm sm:text-base text-ink-muted leading-relaxed">
            {evora.sections.overview}
          </p>
          <p className="text-sm sm:text-base text-ink-muted leading-relaxed">
            {evora.sections.theProblem}
          </p>
        </section>

        <section className="space-y-5 border-t border-rule pt-10">
          <div className="font-mono text-xs text-accent font-semibold">
            02 / Atomic Reservation &amp; QR Ticket Implementation
          </div>
          <h2 className="text-2xl font-semibold tracking-tight text-ink">
            Conditional Seat Increments &amp; Modular Service Layers
          </h2>
          <p className="text-sm sm:text-base text-ink-muted leading-relaxed">
            {evora.sections.whatIBuilt}
          </p>
          <p className="text-sm sm:text-base text-ink-muted leading-relaxed">
            {evora.sections.keyDecisions}
          </p>

          <div className="border border-rule rounded-[6px] bg-surface p-5 space-y-3">
            <div className="font-mono text-xs text-ink font-semibold uppercase tracking-wider">
              Verified Reservation Guard (from bookings.service.js)
            </div>
            <pre className="bg-canvas p-4 rounded-[4px] border border-rule overflow-x-auto font-mono text-xs text-ink leading-relaxed">
{`const reservedEvent = await eventsRepository.findOneAndUpdate(
  {
    _id: eventId,
    status: EVENT_STATUS.PUBLISHED,
    endDate: { $gte: new Date() },
    $expr: { $lt: ["$bookedSeats", "$maxSeats"] }
  },
  { $inc: { bookedSeats: 1 } },
  { new: true }
);`}
            </pre>
            <p className="text-xs text-ink-muted leading-relaxed">
              Evaluating capacity inside the atomic MongoDB update predicate ensures concurrent requests cannot increment bookedSeats past maxSeats, before generating the booking&apos;s QR code pass.
            </p>
          </div>
        </section>

        <section className="space-y-3 border-t border-rule pt-10">
          <div className="font-mono text-xs text-accent font-semibold">
            03 / Security &amp; Reflection
          </div>
          <h2 className="text-2xl font-semibold tracking-tight text-ink">
            Role-Based Access &amp; Academic Distinction
          </h2>
          <p className="text-sm sm:text-base text-ink-muted leading-relaxed">
            {evora.sections.dataAndSecurity}
          </p>
          <p className="text-sm sm:text-base text-ink-muted leading-relaxed">
            {evora.sections.whatILearned}
          </p>
        </section>

        <footer className="border-t border-rule pt-6 flex items-center justify-between text-xs font-mono">
          <Link href="/work" className="text-ink-muted hover:text-ink">
            ← Return to Work
          </Link>
          <a
            href={evora.links.live}
            target="_blank"
            rel="noopener noreferrer"
            className="text-brand hover:underline"
          >
            Launch Demo →
          </a>
        </footer>
      </div>
    </article>
  );
}
