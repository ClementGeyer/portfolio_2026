import type { SiteContent } from "@/content/types";
import LangSwitcher from "./LangSwitcher";

export default function SiteFooter({ c }: { c: SiteContent }) {
  return (
    <footer className="foot">
      <div className="foot-inner">
        <p className="foot-mail"><a href={`mailto:${c.contact.email}`}>{c.contact.email}</a></p>
        <ul className="foot-links">
          {c.contact.links.map((l) => (
            <li key={l.href}><a href={l.href}>{l.label}</a></li>
          ))}
        </ul>
        <LangSwitcher c={c} />
        <p className="foot-copy">{c.footer.copy}</p>
      </div>
    </footer>
  );
}
