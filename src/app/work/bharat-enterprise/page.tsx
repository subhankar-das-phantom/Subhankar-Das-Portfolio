import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { bharatEnterprise } from "@/data/projects";
import { BharatEnterpriseStory } from "@/components/projects/BharatEnterpriseStory";
import { generateSoftwareApplicationJsonLd } from "@/lib/metadata";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Bharat Enterprise — Engineering Case Study",
  description:
    "Editorial architectural breakdown of Bharat Enterprise: multi-tenant tenantId isolation, dual-mode Batch FIFO & manual allocation, idempotency keys, and verified query improvements.",
};

export default function BharatEnterpriseCaseStudy() {
  const jsonLd = generateSoftwareApplicationJsonLd({
    name: bharatEnterprise.title,
    headline: bharatEnterprise.headline,
    description: bharatEnterprise.description,
    url: bharatEnterprise.links.live ?? bharatEnterprise.links.github,
  });

  return (
    <article className="bg-canvas">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-14 pt-8 pb-4">
        <Link
          href="/work"
          className="link-underline inline-flex items-center gap-1.5 text-xs font-mono text-ink-muted hover:text-brand min-h-[36px]"
        >
          <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Back to Selected Work</span>
        </Link>
      </div>

      {/* Unified Editorial Case Study Architecture Storyboard */}
      <BharatEnterpriseStory asPageHeading />

      {/* Grounded Domain Origin & Architecture Summary */}
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-14 py-14 space-y-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-4 space-y-2">
            <h2 className="font-mono text-xs text-brand font-semibold">
              Domain Context &amp; Architecture Notes
            </h2>
            <p className="text-xl font-semibold tracking-tight text-ink">
              Operational origins without fabricated claims
            </p>
          </div>
          <div className="lg:col-span-8 space-y-4 text-sm sm:text-base text-ink-muted leading-relaxed">
            <p>{bharatEnterprise.sections.architecture}</p>
            <p>{bharatEnterprise.sections.dataAndSecurity}</p>
            <div className="border-t border-rule pt-4 grid grid-cols-1 sm:grid-cols-3 gap-4 font-mono text-xs">
              <div>
                <span className="text-ink-subtle block">Domain</span>
                <span className="text-ink font-medium">{bharatEnterprise.origin?.domain}</span>
              </div>
              <div>
                <span className="text-ink-subtle block">First User</span>
                <span className="text-ink font-medium">{bharatEnterprise.origin?.firstUser}</span>
              </div>
              <div>
                <span className="text-ink-subtle block">Feedback Loop</span>
                <span className="text-ink font-medium">{bharatEnterprise.origin?.adoption}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}
