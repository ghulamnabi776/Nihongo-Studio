import type { ReactNode } from "react";

interface RubyTextProps {
  text: string;
  showFurigana?: boolean;
  className?: string;
}

/**
 * Parses inline bracketed furigana like "日本[にほん]語[ご]を勉強[べんきょう]します"
 * into <ruby> elements when showFurigana is true, or plain text when false.
 */
export function RubyText({
  text,
  showFurigana = true,
  className = "",
}: RubyTextProps) {
  const regex =
    /([^\s\u3040-\u309F\u3000-\u303F「」（）、。！？・]+)\[([^\]]+)\]/g;
  const parts: ReactNode[] = [];
  let lastIndex = 0;
  let match: RegExpExecArray | null;
  let keyIdx = 0;

  while ((match = regex.exec(text)) !== null) {
    if (match.index > lastIndex) {
      parts.push(text.slice(lastIndex, match.index));
    }
    const base = match[1];
    const reading = match[2];
    if (showFurigana) {
      parts.push(
        <ruby key={`ruby-${keyIdx++}`}>
          {base}
          <rp>(</rp>
          <rt>{reading}</rt>
          <rp>)</rp>
        </ruby>
      );
    } else {
      parts.push(base);
    }
    lastIndex = regex.lastIndex;
  }

  if (lastIndex < text.length) {
    parts.push(text.slice(lastIndex));
  }

  return (
    <span className={`font-[var(--font-jp)] jp-scaled ${className}`}>
      {parts}
    </span>
  );
}
