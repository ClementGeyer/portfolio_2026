import SitePage from "@/components/SitePage";
import { en } from "@/content/en";
import { buildMetadata } from "../metadata";

export const metadata = buildMetadata(en);

export default function Page() {
  return <SitePage c={en} />;
}
