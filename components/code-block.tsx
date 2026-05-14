/**
 * Server-side syntax-highlighted code block (shiki). Renders the highlighted
 * HTML at build/render time so no client-side highlighter bundle ships.
 */
import { codeToHtml } from "shiki";
import { CopyButton } from "./copy-button";

interface CodeBlockProps {
  code: string;
  lang?: string;
  filename?: string;
  showCopy?: boolean;
}

// The default theme below is shiki's bundled ``github-dark-default`` which
// happens to line up well with our oxblood/muted palette. Surface colour
// gets overridden in CSS so the block matches our cards.
const SHIKI_THEME = "github-dark-default";

export async function CodeBlock({
  code,
  lang = "python",
  filename,
  showCopy = true,
}: CodeBlockProps) {
  const html = await codeToHtml(code.trim(), {
    lang,
    theme: SHIKI_THEME,
  });

  return (
    <div className="overflow-hidden rounded-lg border border-border bg-surface">
      {(filename || showCopy) && (
        <div className="flex items-center justify-between border-b border-border px-4 py-2">
          <span className="font-mono text-xs text-muted">{filename ?? lang}</span>
          {showCopy && <CopyButton text={code.trim()} />}
        </div>
      )}
      <div
        className="overflow-x-auto p-4 font-mono text-sm leading-relaxed [&_pre]:!bg-transparent [&_pre]:!p-0"
        // shiki's output is HTML the server controls; safe.
        dangerouslySetInnerHTML={{ __html: html }}
      />
    </div>
  );
}
