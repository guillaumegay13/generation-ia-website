import type { ReactNode } from "react";

/** Inline markdown: [links](url), **bold** and *italics*. */
function inline(text: string): ReactNode[] {
  const out: ReactNode[] = [];
  const re = /\[([^\]]+)\]\(([^)]+)\)|\*\*([^*]+)\*\*|\*([^*]+)\*/g;
  let last = 0;
  let m: RegExpExecArray | null;
  while ((m = re.exec(text))) {
    if (m.index > last) out.push(text.slice(last, m.index));
    out.push(
      m[1] ? (
        <a
          key={m.index}
          href={m[2]}
          target="_blank"
          rel="noopener noreferrer"
          className="text-accent underline decoration-accent/40 underline-offset-2 transition-colors hover:decoration-accent"
        >
          {m[1]}
        </a>
      ) : m[3] ? (
        <strong key={m.index} className="font-bold text-foreground">
          {m[3]}
        </strong>
      ) : (
        <em key={m.index}>{m[4]}</em>
      ),
    );
    last = m.index + m[0].length;
  }
  if (last < text.length) out.push(text.slice(last));
  return out;
}

/** The small markdown subset used in content/*.md: paragraphs, ## headings, "- " lists, links, bold, italics. */
export default function Markdown({ source, className }: { source: string; className: string }) {
  const lines = source.split("\n").filter((line) => line.trim() && line.trim() !== "---");
  const out: ReactNode[] = [];
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    if (line.startsWith("## ")) {
      out.push(
        <h2 key={i} className="mt-8 mb-3 text-xl font-bold">
          {line.slice(3)}
        </h2>,
      );
    } else if (line.startsWith("- ")) {
      const items: string[] = [];
      while (i < lines.length && lines[i].startsWith("- ")) items.push(lines[i++].slice(2));
      i--;
      out.push(
        <ul key={i} className="mb-4 list-disc space-y-2 pl-5 marker:text-faint">
          {items.map((item, j) => (
            <li key={j} className={className.replace(/\bmb-\S+/, "mb-0")}>
              {inline(item)}
            </li>
          ))}
        </ul>,
      );
    } else {
      out.push(
        <p key={i} className={className}>
          {inline(line)}
        </p>,
      );
    }
  }
  return out;
}
