import { EMAIL, PROFILES } from "@/content/shared";
import type { SiteContent } from "@/content/types";
import ExternalLink from "./ExternalLink";

export default function SiteFooter({ c }: { c: SiteContent }) {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <span>{c.footer.copy}</span>
        <div className="footer-links">
          <a href={`mailto:${EMAIL}`}>Email</a>
          {PROFILES.map((l) => (
            <ExternalLink key={l.href} href={l.href} label={l.label} newTabLabel={c.newTabLabel} />
          ))}
        </div>
      </div>
    </footer>
  );
}
