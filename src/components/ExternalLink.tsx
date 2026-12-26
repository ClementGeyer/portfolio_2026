const ARROW = " ↗";

interface Props {
  href: string;
  /** Visible text. A trailing " ↗" is rendered but hidden from screen readers. */
  label: string;
  /** Localized "opens in a new tab", for screen readers. */
  newTabLabel: string;
  /** Tells apart links that share a label, for screen readers. */
  context?: string;
  className?: string;
}

/** Link that leaves the site, in a new tab. */
export default function ExternalLink({ href, label, newTabLabel, context, className }: Props) {
  const hasArrow = label.endsWith(ARROW);
  return (
    <a className={className} href={href} target="_blank" rel="noopener noreferrer">
      {/* One wrapper, so that flex links do not turn the arrow into a separate item with its own gap. */}
      <span>
        {hasArrow ? label.slice(0, -ARROW.length) : label}
        {hasArrow && <span aria-hidden="true">{ARROW}</span>}
        <span className="sr-only">{`${context ? `, ${context}` : ""} (${newTabLabel})`}</span>
      </span>
    </a>
  );
}
