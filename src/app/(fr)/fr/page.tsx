import SitePage from "@/components/SitePage";
import { fr } from "@/content/fr";
import { buildMetadata } from "../../metadata";

export const metadata = buildMetadata(fr);

export default function Page() {
  return <SitePage c={fr} />;
}
