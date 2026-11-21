import { OG_SIZE, ogCard } from "@/lib/og-card";

export const size = OG_SIZE;
export const contentType = "image/png";
export const alt = "Field Notes, Gabriel Thayil's blog";

export default function Image() {
  return ogCard({
    kicker: "FIELD NOTES",
    title: "Write-ups from projects, hackathons and experiments",
    footer: "Gabriel Thayil's blog",
    accent: "aurora"
  });
}
