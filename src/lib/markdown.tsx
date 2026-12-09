/* Renderizador de Markdown mínimo e seguro (sem HTML bruto): ## títulos, listas, citações, **negrito**, *itálico*, [links](/...). */
import { Fragment, type ReactNode } from "react";

function inline(text: string, key: string): ReactNode[] {
  const out: ReactNode[] = [];
  const re = /(\*\*[^*]+\*\*|\*[^*]+\*|\[[^\]]+\]\([^)\s]+\))/g;
  let last = 0;
  let m: RegExpExecArray | null;
  let i = 0;
  while ((m = re.exec(text))) {
    if (m.index > last) out.push(text.slice(last, m.index));
    const tok = m[0];
    if (tok.startsWith("**")) out.push(<strong key={`${key}-${i++}`}>{tok.slice(2, -2)}</strong>);
    else if (tok.startsWith("*")) out.push(<em key={`${key}-${i++}`}>{tok.slice(1, -1)}</em>);
    else {
      const [, label, href] = /^\[([^\]]+)\]\(([^)\s]+)\)$/.exec(tok) ?? [];
      // Somente links internos ou https (bloqueia javascript: e afins)
      const safe = href && (href.startsWith("/") || /^https:\/\//i.test(href));
      out.push(
        safe ? (
          <a key={`${key}-${i++}`} href={href} className="font-medium text-primary underline" {...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer external" } : {})}>
            {label}
          </a>
        ) : (
          label
        ),
      );
    }
    last = m.index + tok.length;
  }
  if (last < text.length) out.push(text.slice(last));
  return out;
}

export function Markdown({ source }: { source: string }) {
  const blocks = source.replace(/\r\n/g, "\n").split(/\n{2,}/);
  return (
    <div className="prose-honra scripture-free">
      {blocks.map((b, bi) => {
        const t = b.trim();
        const k = `b${bi}`;
        if (!t) return null;
        if (t.startsWith("## ")) return <h2 key={k}>{inline(t.slice(3), k)}</h2>;
        if (t.startsWith("### ")) return <h3 key={k} className="mb-2 mt-6 text-lg">{inline(t.slice(4), k)}</h3>;
        const lines = t.split("\n");
        if (lines.every(l => /^[-*] /.test(l.trim())))
          return (
            <ul key={k}>
              {lines.map((l, li) => (
                <li key={li}>{inline(l.trim().slice(2), `${k}-${li}`)}</li>
              ))}
            </ul>
          );
        if (lines.every(l => l.trim().startsWith(">")))
          return <blockquote key={k}>{inline(lines.map(l => l.trim().replace(/^>\s?/, "")).join(" "), k)}</blockquote>;
        return (
          <p key={k}>
            {lines.map((l, li) => (
              <Fragment key={li}>
                {li > 0 && <br />}
                {inline(l, `${k}-${li}`)}
              </Fragment>
            ))}
          </p>
        );
      })}
    </div>
  );
}

/** Texto puro (para resumos e buscas). */
export const plainText = (md: string) => md.replace(/[#>*_[\]]/g, "").replace(/\(\/[^)]*\)/g, "").replace(/\s+/g, " ").trim();
