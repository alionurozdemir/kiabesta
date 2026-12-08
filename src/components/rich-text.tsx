import React from "react";

const TOKEN_RE = /(`[^`]+`|\*\*(.+?)\*\*(?!\*)|!!(.+?)!!(?!!))/g;
const INNER_CODE_RE = /(`[^`]+`)/g;

function renderInnerCode(
  text: string,
  outer: "bold" | "danger",
  keyPrefix: string
) {
  const parts: React.ReactNode[] = [];
  let last = 0;
  let idx = 0;

  for (const m of text.matchAll(INNER_CODE_RE)) {
    const start = m.index ?? 0;
    if (start > last) {
      parts.push(
        <span
          key={`${keyPrefix}-t-${idx++}`}
          className={
            outer === "danger"
              ? "font-semibold text-[#B91C1C]"
              : "font-semibold text-[#090C1D]"
          }
        >
          {text.slice(last, start)}
        </span>
      );
    }
    const codeVal = m[0].slice(1, -1);
    parts.push(
      <code
        key={`${keyPrefix}-c-${idx++}`}
        className={
          outer === "danger"
            ? "mx-0.5 inline-flex items-center rounded-full border border-[#FECACA] bg-[#FEF2F2] px-2 py-0.5 font-mono text-[0.85em] font-semibold text-[#B91C1C]"
            : "mx-0.5 inline-flex items-center rounded-full border border-[#2A2A2A] bg-white px-2 py-0.5 font-mono text-[0.85em] font-semibold text-[#090C1D]"
        }
      >
        {codeVal}
      </code>
    );
    last = start + m[0].length;
  }

  if (last < text.length) {
    parts.push(
      <span
        key={`${keyPrefix}-end`}
        className={
          outer === "danger"
            ? "font-semibold text-[#B91C1C]"
            : "font-semibold text-[#090C1D]"
        }
      >
        {text.slice(last)}
      </span>
    );
  }
  return parts;
}

export function RichText({
  text,
  className,
}: {
  text: string;
  className?: string;
}) {
  const nodes: React.ReactNode[] = [];
  let last = 0;
  let idx = 0;

  for (const m of text.matchAll(TOKEN_RE)) {
    const start = m.index ?? 0;
    if (start > last) {
      nodes.push(<React.Fragment key={`p-${idx++}`}>{text.slice(last, start)}</React.Fragment>);
    }
    const tok = m[0];
    if (tok.startsWith("`")) {
      nodes.push(
        <code
          key={`c-${idx++}`}
          className="mx-0.5 inline-flex items-center rounded-full border border-[#D4D4D4] bg-[#F8F9FA] px-2 py-0.5 font-mono text-[0.85em] font-semibold text-[#202020]"
        >
          {tok.slice(1, -1)}
        </code>
      );
    } else if (tok.startsWith("**")) {
      nodes.push(
        <React.Fragment key={`b-${idx++}`}>
          {renderInnerCode(tok.slice(2, -2), "bold", `b-${idx}`)}
        </React.Fragment>
      );
    } else if (tok.startsWith("!!")) {
      nodes.push(
        <React.Fragment key={`d-${idx++}`}>
          {renderInnerCode(tok.slice(2, -2), "danger", `d-${idx}`)}
        </React.Fragment>
      );
    }
    last = start + tok.length;
  }

  if (last < text.length) {
    nodes.push(<React.Fragment key="tail">{text.slice(last)}</React.Fragment>);
  }

  return <span className={className}>{nodes}</span>;
}
