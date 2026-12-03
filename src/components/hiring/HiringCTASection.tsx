import Link from "next/link";
import { FileText, Mail } from "lucide-react";
import { siteConfig } from "@/data/site";
import {
  MotionReveal,
  MotionStaggerGroup,
  MotionStaggerItem,
  MotionTap,
} from "@/components/motion/MotionReveal";
import { SocialIcon } from "@/components/ui/SocialIcon";
import { CopyEmailButton } from "@/components/contact/CopyEmailButton";

export function HiringCTASection() {
  return (
    <section
      id="contact"
      className="relative overflow-hidden theme-charcoal material-colophon-closing py-24 sm:py-32 border-t border-rule text-[#ECEAE2]"
    >
      {/* Subtle overhead grazing studio key-rim accent */}
      <div
        aria-hidden="true"
        className="closing-key-rim pointer-events-none absolute -top-24 right-[-10%] w-[520px] h-[360px] rounded-full"
        style={{
          background:
            "radial-gradient(closest-side, rgba(222, 138, 94, 0.14), rgba(222, 138, 94, 0.03) 60%, transparent 100%)",
        }}
      />
      <div className="relative max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-14">
        <MotionReveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-end">
            {/* Closing Editorial Typography & Separated Actions */}
            <div className="lg:col-span-8 space-y-7">
              <h2 className="text-4xl sm:text-5xl lg:text-7xl font-semibold tracking-[-0.042em] leading-[0.98] text-[#ECEAE2]">
                Let&apos;s build something meaningful.
              </h2>

              <p className="text-base sm:text-xl text-[#AFB4BC] leading-relaxed max-w-2xl">
                I&apos;m open to software development internships and junior engineering roles where I can contribute across frontend, backend, databases and product engineering.
              </p>

              <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3 pt-2">
                {/* Primary Action 1: Direct mailto link (Strictly Separated From Copy) */}
                <MotionTap className="w-full sm:w-auto">
                  <a
                    href={`mailto:${siteConfig.email}`}
                    className="btn-tactile w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-6 py-3.5 text-sm font-semibold bg-brand hover:bg-brand-hover text-[#202326] rounded-[4px] min-h-[46px]"
                  >
                    <Mail className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>Email ({siteConfig.email})</span>
                  </a>
                </MotionTap>

                {/* Primary Action 2: Dedicated Clipboard Copy with Pulse */}
                <CopyEmailButton email={siteConfig.email} />

                {/* Primary Action 3: View Resume */}
                <MotionTap className="w-full sm:w-auto">
                  <Link
                    href="/resume"
                    className="btn-tactile w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3.5 text-sm font-medium bg-[#272B2F] hover:bg-[#2F3439] text-[#ECEAE2] border border-[#4A5159] rounded-[4px] min-h-[46px]"
                  >
                    <FileText className="w-4 h-4" aria-hidden="true" />
                    <span>View Resume</span>
                  </Link>
                </MotionTap>
              </div>
            </div>

            {/* Calm Direct Channels */}
            <div className="lg:col-span-4 lg:border-l lg:border-[#363B41] lg:pl-10 space-y-4">
              <div className="text-xs font-mono text-[#AFB4BC] font-medium">
                Direct Channels
              </div>
              <MotionStaggerGroup staggerDelay={0.055}>
                <ul className="divide-y divide-[#363B41] border-y border-[#363B41] text-sm">
                  <MotionStaggerItem yOffset={6}>
                    <li>
                      <a
                        href={siteConfig.links.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-between py-3.5 text-[#ECEAE2] hover:text-brand transition-colors min-h-[44px]"
                      >
                        <span className="inline-flex items-center gap-2.5">
                          <SocialIcon brand="github" size={16} />
                          <span>GitHub</span>
                        </span>
                        <span className="font-mono text-xs text-[#AFB4BC]">
                          subhankar-das-phantom
                        </span>
                      </a>
                    </li>
                  </MotionStaggerItem>
                  <MotionStaggerItem yOffset={6}>
                    <li>
                      <a
                        href={siteConfig.links.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-between py-3.5 text-[#ECEAE2] hover:text-brand transition-colors min-h-[44px]"
                      >
                        <span className="inline-flex items-center gap-2.5">
                          <SocialIcon brand="linkedin" size={16} />
                          <span>LinkedIn</span>
                        </span>
                        <span className="font-mono text-xs text-[#AFB4BC]">Profile</span>
                      </a>
                    </li>
                  </MotionStaggerItem>
                  <MotionStaggerItem yOffset={6}>
                    <li>
                      <Link
                        href="/contact"
                        className="flex items-center justify-between py-3.5 text-brand font-medium hover:underline min-h-[44px]"
                      >
                        <span>Dedicated contact page</span>
                        <span className="font-mono text-xs">/contact</span>
                      </Link>
                    </li>
                  </MotionStaggerItem>
                </ul>
              </MotionStaggerGroup>
            </div>
          </div>
        </MotionReveal>
      </div>
    </section>
  );
}
