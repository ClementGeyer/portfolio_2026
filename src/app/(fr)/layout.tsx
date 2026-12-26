import "@/styles/tokens.css";
import "@/styles/globals.css";
import { fontClassName } from "../fonts";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" className={fontClassName}>
      <body>{children}</body>
    </html>
  );
}
