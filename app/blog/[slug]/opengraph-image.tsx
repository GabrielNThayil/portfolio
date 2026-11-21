import { getPost } from "@/lib/blog-store";
import { formatDate, readingMinutes, SLUG_PATTERN } from "@/lib/blog-types";
import { OG_SIZE, ogCard } from "@/lib/og-card";

export const size = OG_SIZE;
export const contentType = "image/png";
export const alt = "Blog post by Gabriel Thayil";

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = SLUG_PATTERN.test(slug) ? await getPost(slug) : null;

  // Never reveal a draft's title through its preview image
  if (!post || !post.published) {
    return ogCard({ kicker: "FIELD NOTES", title: "Gabriel Thayil's blog", footer: "Gabriel Thayil" });
  }

  return ogCard({
    kicker: "FIELD NOTES",
    title: post.title,
    footer: `Gabriel Thayil  ·  ${formatDate(post.date)}  ·  ${readingMinutes(post)} min read`,
    accent: post.accent
  });
}
