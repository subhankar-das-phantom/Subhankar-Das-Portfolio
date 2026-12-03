import React from "react";
import { canonicalTechnologies } from "@/data/technologies";
import { TechIcon } from "@/components/ui/TechIcon";

interface ProjectTechStripProps {
  technologies: string[];
  className?: string;
  showLogos?: boolean;
  label?: string;
}

export function ProjectTechStrip({
  technologies,
  className = "",
  showLogos = true,
  label = "Stack",
}: ProjectTechStripProps) {
  const uniqueTechnologies: string[] = [];
  const seen = new Set<string>();

  for (const tech of technologies) {
    const trimmed = tech.trim();
    const normalizedKey = trimmed.toLowerCase();
    if (trimmed && !seen.has(normalizedKey)) {
      seen.add(normalizedKey);
      uniqueTechnologies.push(trimmed);
    }
  }

  return (
    <div
      className={`flex flex-wrap items-center gap-x-3 gap-y-2 text-xs font-mono text-ink-muted ${className}`}
    >
      {label && (
        <span className="text-ink-subtle text-xs">
          {label}:
        </span>
      )}
      {uniqueTechnologies.map((techName, idx) => {
        const normalized = techName.toLowerCase();
        const record =
          canonicalTechnologies.find(
            (t) => t.name.toLowerCase() === normalized
          ) ??
          canonicalTechnologies.find((t) =>
            normalized.startsWith(`${t.name.toLowerCase()} `)
          );

        return (
          <React.Fragment key={techName}>
            <span className="inline-flex items-center gap-1.5 text-ink font-medium">
              {showLogos && record?.logo && (
                <TechIcon name={record.name} logo={record.logo} size={14} />
              )}
              <span>{techName}</span>
            </span>
            {idx < uniqueTechnologies.length - 1 && (
              <span className="text-rule-strong" aria-hidden="true">
                /
              </span>
            )}
          </React.Fragment>
        );
      })}
    </div>
  );
}
