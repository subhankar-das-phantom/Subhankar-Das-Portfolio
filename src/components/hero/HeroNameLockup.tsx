import type { CSSProperties } from "react";

const WORDMARK_LETTERS = ["S", "U", "B", "H", "A", "N", "K", "A", "R"];

interface HeroNameLockupProps {
  className?: string;
  asHeading?: boolean;
  style?: CSSProperties;
}

/**
 * Exact shared per-glyph wordmark geometry used by BOTH HeroSection and
 * HeroIntroOverlay so every letter lands with 0.000px kerning/position jump.
 * Renders monumental SUBHANKAR with a smaller italic "Das" tucked beneath "AR".
 */
export function HeroNameLockup({
  className = "",
  asHeading = false,
  style,
}: HeroNameLockupProps) {
  const Tag = asHeading ? "h1" : "div";

  return (
    <Tag
      className={`hero-wordmark-shadow relative inline-flex flex-col items-end select-none ${className}`}
      style={style}
      aria-label={asHeading ? "Subhankar Das" : undefined}
      aria-hidden={asHeading ? undefined : true}
    >
      <span
        className="flex whitespace-nowrap leading-[0.82]"
        aria-hidden={asHeading ? true : undefined}
      >
        {WORDMARK_LETTERS.map((char, idx) => (
          <span key={`${char}-${idx}`} className="hero-giant-word inline-block">
            {char}
          </span>
        ))}
      </span>
      <span
        className="hero-das-sub whitespace-nowrap block"
        aria-hidden={asHeading ? true : undefined}
      >
        Das
      </span>
    </Tag>
  );
}
