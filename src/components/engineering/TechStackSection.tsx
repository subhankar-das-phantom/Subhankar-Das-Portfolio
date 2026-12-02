import { technologyGroups } from "@/data/technologies";
import { TechIcon } from "@/components/ui/TechIcon";

export function TechStackSection() {
  return (
    <section className="py-20 sm:py-24 border-b border-rule bg-canvas">
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12 space-y-12">
        {/* Section Header */}
        <div className="flex flex-wrap items-end justify-between gap-6 border-b border-rule pb-6">
          <h2 className="text-3xl sm:text-4xl font-semibold tracking-[-0.03em] text-ink">
            Tools, Protocols &amp; Stack
          </h2>
          <p className="text-sm text-ink-muted max-w-md leading-relaxed">
            Each project page lists only what runs in that codebase. Across web SaaS and native Windows systems, these are the core tools and protocols used.
          </p>
        </div>

        {/* Restrained Typographic Index (No Badge Wall) */}
        <div className="divide-y divide-rule border-y border-rule">
          {technologyGroups.map((group) => (
            <div
              key={group.category}
              className="py-5 grid grid-cols-1 md:grid-cols-12 gap-4 items-baseline"
            >
              <h3 className="md:col-span-3 font-mono text-xs font-semibold uppercase tracking-[0.1em] text-brand">
                {group.title}
              </h3>
              <ul className="md:col-span-9 flex flex-wrap items-center gap-x-6 gap-y-2.5 text-sm text-ink">
                {group.items.map((item) => (
                  <li
                    key={item.name}
                    className="inline-flex items-center gap-2 font-mono text-xs sm:text-[0.80rem]"
                  >
                    {item.logo && (
                      <TechIcon name={item.name} logo={item.logo} size={15} />
                    )}
                    <span>{item.name}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
