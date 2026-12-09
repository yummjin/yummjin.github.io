import ReactMarkdown from "react-markdown";
import rehypeHighlight from "rehype-highlight";
import remarkGfm from "remark-gfm";

export function Markdown({ children }: { children: string }) {
  return (
    <article className="prose prose-lg dark:prose-invert max-w-none">
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        rehypePlugins={[rehypeHighlight]}
        components={{
          img: ({ src, alt }) => (
            <figure className="not-prose my-6 flex w-full items-center justify-center border border-[var(--color-border)] bg-[var(--color-canvas)]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={String(src)}
                alt={alt ?? ""}
                loading="lazy"
                className="max-h-[400px] w-auto max-w-full object-contain"
              />
            </figure>
          ),
        }}
      >
        {children}
      </ReactMarkdown>
    </article>
  );
}
