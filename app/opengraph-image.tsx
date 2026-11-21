import { OG_SIZE, ogCard } from "@/lib/og-card";

export const size = OG_SIZE;
export const contentType = "image/png";
export const alt = "Gabriel Thayil, building intelligent software systems";

export default function Image() {
  return ogCard({
    kicker: "GT // ORBITAL",
    title: "Gabriel Thayil. Building intelligent software systems.",
    footer: "AI, full-stack and embedded engineering",
    accent: "aurora"
  });
}
