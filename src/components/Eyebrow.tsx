/** Section eyebrow with an editorial chapter number, e.g. "01 · Services". The number is decorative. */
export default function Eyebrow({ n, children }: { n: number; children: React.ReactNode }) {
  return (
    <p className="eyebrow">
      <span className="eyebrow-num" aria-hidden="true">{String(n).padStart(2, "0")}</span>
      {children}
    </p>
  );
}
