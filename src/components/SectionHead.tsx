/** Section heading row: numbered eyebrow and title on the left, short note on the right. */
export default function SectionHead({ id, eyebrow, title, note }: { id: string; eyebrow: string; title: string; note: string }) {
  return (
    <div className="section-head">
      <div>
        <span className="eyebrow">{eyebrow}</span>
        <h2 id={id} className="section-title">{title}</h2>
      </div>
      <p className="section-note">{note}</p>
    </div>
  );
}
