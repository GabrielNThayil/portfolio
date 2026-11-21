import ReactMarkdown from "react-markdown";
import rehypeHighlight from "rehype-highlight";
import remarkGfm from "remark-gfm";
import { CodeBlock } from "./CodeBlock";

/** Renders post markdown with syntax-highlighted code. Raw HTML in the source is ignored (react-markdown's default). */
export function Markdown({ children }: { children: string }) {
  return (
    <ReactMarkdown
      remarkPlugins={[remarkGfm]}
      rehypePlugins={[[rehypeHighlight, { detect: false }]]}
      components={{
        a: ({ href, children: label }) => {
          const external = href?.startsWith("http");
          return (
            <a href={href} {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
              {label}
            </a>
          );
        },
        // eslint-disable-next-line @next/next/no-img-element
        img: ({ src, alt }) => <img src={typeof src === "string" ? src : undefined} alt={alt ?? ""} loading="lazy" />,
        pre: ({ children: code, node }) => {
          const className = (node?.children?.[0] as { properties?: { className?: unknown } } | undefined)?.properties?.className;
          const lang = Array.isArray(className)
            ? (className.find((c) => typeof c === "string" && c.startsWith("language-")) as string | undefined)?.replace("language-", "")
            : undefined;
          return <CodeBlock lang={lang}>{code}</CodeBlock>;
        }
      }}
    >
      {children}
    </ReactMarkdown>
  );
}
