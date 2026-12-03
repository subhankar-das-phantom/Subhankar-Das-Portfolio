import { codeToHtml } from "shiki";
import { CopyCodeButton } from "@/components/blog/CopyCodeButton";

const LANG_ALIASES: Record<string, string> = {
  js: "javascript",
  jsx: "jsx",
  ts: "typescript",
  tsx: "tsx",
  rs: "rust",
  rust: "rust",
  sh: "bash",
  bash: "bash",
  json: "json",
  md: "markdown",
  txt: "text",
  text: "text",
};

interface CodeBlockProps {
  code: string;
  language?: string;
  filename?: string;
}

export async function CodeBlock({
  code,
  language = "text",
  filename,
}: CodeBlockProps) {
  const normalizedLang = LANG_ALIASES[language.toLowerCase()] ?? "text";
  const trimmedCode = code.replace(/\n+$/, "");

  let highlightedHtml = "";
  try {
    highlightedHtml = await codeToHtml(trimmedCode, {
      lang: normalizedLang,
      themes: {
        light: "github-light",
        dark: "github-dark-dimmed",
      },
      defaultColor: false,
    });
  } catch {
    highlightedHtml = "";
  }

  return (
    <figure className="my-7 rounded-[4px] border border-rule-strong bg-surface overflow-hidden shadow-paper">
      <div className="flex items-center justify-between gap-3 px-4 py-2 border-b border-rule bg-surface-muted/60">
        <div className="flex items-center gap-2 min-w-0">
          <span className="font-mono text-[11px] uppercase tracking-wider text-brand font-medium">
            {normalizedLang}
          </span>
          {filename && (
            <>
              <span className="text-rule-strong text-xs" aria-hidden="true">
                /
              </span>
              <span className="font-mono text-[11px] text-ink-muted truncate">
                {filename}
              </span>
            </>
          )}
        </div>
        <CopyCodeButton code={trimmedCode} />
      </div>

      {highlightedHtml ? (
        <div
          className="blog-shiki overflow-x-auto px-4 py-4 text-[13px] leading-[1.6] font-mono max-w-full"
          dangerouslySetInnerHTML={{ __html: highlightedHtml }}
        />
      ) : (
        <div className="overflow-x-auto px-4 py-4 text-[13px] leading-[1.6] font-mono text-ink max-w-full">
          <pre className="m-0 bg-transparent p-0">
            <code>{trimmedCode}</code>
          </pre>
        </div>
      )}
    </figure>
  );
}
