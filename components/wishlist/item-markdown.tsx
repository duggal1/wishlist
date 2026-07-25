import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

export function ItemMarkdown({ text }: { text: string }) {
  return (
    <ReactMarkdown
      remarkPlugins={[remarkGfm]}
      components={{
        // item text is always a single line — unwrap the paragraph so
        // markdown renders inline instead of as a block
        p: ({ children }) => <>{children}</>,
        strong: ({ children }) => (
          <strong className="font-medium text-neutral-900 dark:text-neutral-100">{children}</strong>
        ),
        em: ({ children }) => <em className="italic">{children}</em>,
        code: ({ children }) => (
          <code className="rounded-md bg-stone-100 px-1 py-0.5 text-[12px] dark:bg-neutral-800">
            {children}
          </code>
        ),
        a: ({ children, href }) => (
          <a
            href={href}
            target="_blank"
            rel="noreferrer"
            className="text-blue-600 underline decoration-dotted underline-offset-2 hover:text-blue-700 dark:text-blue-500"
          >
            {children}
          </a>
        ),
      }}
    >
      {text}
    </ReactMarkdown>
  );
}
