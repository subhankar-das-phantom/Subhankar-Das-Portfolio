import React from "react";
import Link from "next/link";
import type { MDXComponents } from "mdx/types";
import { CodeBlock } from "@/components/blog/CodeBlock";
import { Callout } from "@/components/blog/Callout";
import { BenchmarkTable } from "@/components/blog/BenchmarkTable";
import { ArchitectureDiagram } from "@/components/blog/ArchitectureDiagram";

function extractCodeBlockData(children: React.ReactNode): {
  code: string;
  language: string;
  filename?: string;
} {
  if (React.isValidElement(children)) {
    const props = children.props as {
      className?: string;
      children?: unknown;
    };
    const className = props.className ?? "";
    const langMatch = /language-([a-z0-9_-]+)/i.exec(className);
    const language = langMatch ? langMatch[1] : "text";
    let code = typeof props.children === "string" ? props.children : String(props.children ?? "");
    let filename: string | undefined;

    const firstLineMatch = /^(?:\/\/|#)\s*file:\s*([^\n]+)\n/i.exec(code);
    if (firstLineMatch) {
      filename = firstLineMatch[1].trim();
      code = code.slice(firstLineMatch[0].length);
    }

    return { code, language, filename };
  }

  return {
    code: typeof children === "string" ? children : String(children ?? ""),
    language: "text",
  };
}

const components: MDXComponents = {
  h2: ({ children, id, ...props }) => (
    <h2
      id={id}
      className="group scroll-mt-24 mt-12 mb-4 text-xl sm:text-2xl font-semibold tracking-[-0.025em] text-ink border-b border-rule pb-2"
      {...props}
    >
      <a
        href={id ? `#${id}` : undefined}
        className="inline-flex items-baseline gap-2 no-underline text-inherit hover:text-brand transition-colors"
      >
        <span>{children}</span>
        {id && (
          <span
            aria-hidden="true"
            className="opacity-0 group-hover:opacity-100 font-mono text-xs text-brand transition-opacity"
          >
            #
          </span>
        )}
      </a>
    </h2>
  ),
  h3: ({ children, id, ...props }) => (
    <h3
      id={id}
      className="group scroll-mt-24 mt-8 mb-3 text-lg font-semibold tracking-[-0.015em] text-ink"
      {...props}
    >
      <a
        href={id ? `#${id}` : undefined}
        className="inline-flex items-baseline gap-2 no-underline text-inherit hover:text-brand transition-colors"
      >
        <span>{children}</span>
        {id && (
          <span
            aria-hidden="true"
            className="opacity-0 group-hover:opacity-100 font-mono text-xs text-brand transition-opacity"
          >
            #
          </span>
        )}
      </a>
    </h3>
  ),
  p: ({ children, ...props }) => (
    <p className="my-5 text-[15.5px] sm:text-[16.5px] leading-[1.78] text-ink-muted" {...props}>
      {children}
    </p>
  ),
  a: ({ href = "", children, ...props }) => {
    const isExternal = href.startsWith("http://") || href.startsWith("https://");
    if (isExternal) {
      return (
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className="text-brand underline underline-offset-4 decoration-brand/40 hover:decoration-brand font-medium transition-colors"
          {...props}
        >
          {children}
        </a>
      );
    }
    return (
      <Link
        href={href}
        className="text-brand underline underline-offset-4 decoration-brand/40 hover:decoration-brand font-medium transition-colors"
        {...props}
      >
        {children}
      </Link>
    );
  },
  ul: ({ children, ...props }) => (
    <ul
      className="my-5 pl-5 space-y-2 list-disc marker:text-brand text-[15.5px] sm:text-[16px] leading-[1.72] text-ink-muted"
      {...props}
    >
      {children}
    </ul>
  ),
  ol: ({ children, ...props }) => (
    <ol
      className="my-5 pl-5 space-y-2 list-decimal marker:text-brand marker:font-mono marker:text-xs text-[15.5px] sm:text-[16px] leading-[1.72] text-ink-muted"
      {...props}
    >
      {children}
    </ol>
  ),
  li: ({ children, ...props }) => (
    <li className="pl-1 [&_strong]:text-ink [&_strong]:font-semibold" {...props}>
      {children}
    </li>
  ),
  blockquote: ({ children, ...props }) => (
    <blockquote
      className="my-6 border-l-2 border-brand pl-4 sm:pl-5 italic font-serif text-lg sm:text-xl text-ink leading-relaxed"
      {...props}
    >
      {children}
    </blockquote>
  ),
  hr: () => <hr className="my-10 border-t border-rule" />,
  code: ({ children, className, ...props }) => {
    if (className && className.includes("language-")) {
      return (
        <code className={className} {...props}>
          {children}
        </code>
      );
    }
    return (
      <code
        className="px-1.5 py-0.5 rounded-[3px] bg-surface-muted border border-rule font-mono text-[0.84em] text-ink break-words"
        {...props}
      >
        {children}
      </code>
    );
  },
  pre: ({ children }) => {
    const { code, language, filename } = extractCodeBlockData(children);
    return <CodeBlock code={code} language={language} filename={filename} />;
  },
  table: ({ children, ...props }) => (
    <div className="my-7 border border-rule-strong rounded-[4px] bg-surface overflow-x-auto max-w-full shadow-paper">
      <table className="w-full text-left border-collapse text-xs sm:text-sm" {...props}>
        {children}
      </table>
    </div>
  ),
  thead: ({ children, ...props }) => (
    <thead
      className="border-b border-rule font-mono text-[11px] uppercase tracking-wider text-ink-subtle bg-surface-muted/50"
      {...props}
    >
      {children}
    </thead>
  ),
  th: ({ children, ...props }) => (
    <th className="py-2.5 px-3.5 font-medium" {...props}>
      {children}
    </th>
  ),
  td: ({ children, ...props }) => (
    <td className="py-2.5 px-3.5 border-t border-rule text-ink-muted align-top" {...props}>
      {children}
    </td>
  ),
  strong: ({ children, ...props }) => (
    <strong className="font-semibold text-ink" {...props}>
      {children}
    </strong>
  ),
  Callout,
  BenchmarkTable,
  ArchitectureDiagram,
  CodeBlock,
};

export function useMDXComponents(): MDXComponents {
  return components;
}
