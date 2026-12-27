import { AGENTDOCK } from "@/content/shared";

/** Drawing of the agentdock tray with sample data. Screen readers get one image with a label, not the fake rows. */
export default function TraySpecimen({ caption }: { caption: string }) {
  const s = AGENTDOCK.specimen;
  return (
    <div className="featured-specimen" role="img" aria-label={s.label}>
      <span className="specimen-caption">{caption}</span>
      <div className="tray-window">
        <div className="tray-topbar">
          <div className="tray-brand">
            <span className="tray-mini-dot" />
            <span>{AGENTDOCK.name}</span>
          </div>
          <span className="tray-count">{s.count}</span>
        </div>
        <div className="tray-list">
          {s.rows.map((r) => (
            <div key={r.repo} className="tray-row">
              <div className="tray-row-left">
                <span className="tray-repo">{r.repo}</span>
                <span className="tray-agent">{r.agent}</span>
              </div>
              <span className={`tray-status ${r.tone}`}>{r.status}</span>
            </div>
          ))}
        </div>
      </div>
      <div className="tray-pill-dock">
        <span className="pill-dot-amber" />
        <span>{s.waiting}</span>
        <span style={{ opacity: 0.35 }}>·</span>
        <span className="pill-dot-green" />
        <span>{s.running}</span>
      </div>
    </div>
  );
}
