"use client";

import React from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import rehypeRaw from "rehype-raw";
import { MermaidChart } from "./MermaidChart";

interface MarkdownRendererProps {
  content: string;
}

export function MarkdownRenderer({ content }: MarkdownRendererProps) {
  // Split content to handle mermaid blocks separately
  const parts = content.split(/(```mermaid[\s\S]*?```)/);

  return (
    <div className="prose prose-invert prose-sm max-w-none prose-table:w-full prose-table:border-collapse prose-th:border prose-th:border-[var(--border)] prose-th:bg-[var(--bg2)] prose-th:px-3 prose-th:py-2 prose-th:text-left prose-th:font-medium prose-th:text-[var(--text0)] prose-td:border prose-td:border-[var(--border)] prose-td:px-3 prose-td:py-2 prose-td:text-[var(--text1)] prose-pre:bg-[var(--bg2)] prose-pre:border prose-pre:border-[var(--border)] prose-code:text-[var(--accent)] prose-a:text-[var(--accent)] prose-headings:text-[var(--text0)] prose-p:text-[var(--text1)] prose-li:text-[var(--text1)] prose-blockquote:border-[var(--accent)] prose-blockquote:text-[var(--text1)]">
      {parts.map((part, index) => {
        // Check if this part is a mermaid code block
        const mermaidMatch = part.match(/```mermaid([\s\S]*?)```/);
        if (mermaidMatch) {
          return <MermaidChart key={index} chart={mermaidMatch[1].trim()} />;
        }

        // Render regular markdown
        return (
          <ReactMarkdown
            key={index}
            remarkPlugins={[remarkGfm]}
            rehypePlugins={[rehypeRaw]}
            components={{
              table: ({ children }) => (
                <div className="overflow-x-auto my-4">
                  <table className="w-full border-collapse border border-[var(--border)] text-xs">
                    {children}
                  </table>
                </div>
              ),
              th: ({ children }) => (
                <th className="border border-[var(--border)] bg-[var(--bg2)] px-3 py-2 text-left font-medium text-[var(--text0)]">
                  {children}
                </th>
              ),
              td: ({ children }) => (
                <td className="border border-[var(--border)] px-3 py-2 text-[var(--text1)]">
                  {children}
                </td>
              ),
              code: ({ children, className }) => {
                const isInline = !className;
                if (isInline) {
                  return (
                    <code className="bg-[var(--bg2)] px-1 py-0.5 rounded text-[var(--accent)] text-xs">
                      {children}
                    </code>
                  );
                }
                return (
                  <code className="block bg-[var(--bg2)] p-3 rounded border border-[var(--border)] overflow-x-auto text-xs my-2">
                    {children}
                  </code>
                );
              },
              pre: ({ children }) => <div className="my-2">{children}</div>,
              h1: ({ children }) => (
                <h1 className="text-xl font-bold text-[var(--text0)] mt-6 mb-3 border-b border-[var(--border)] pb-2">
                  {children}
                </h1>
              ),
              h2: ({ children }) => (
                <h2 className="text-lg font-semibold text-[var(--text0)] mt-5 mb-2">
                  {children}
                </h2>
              ),
              h3: ({ children }) => (
                <h3 className="text-base font-semibold text-[var(--text0)] mt-4 mb-2">
                  {children}
                </h3>
              ),
              p: ({ children }) => (
                <p className="text-[var(--text1)] mb-3 leading-relaxed">{children}</p>
              ),
              a: ({ href, children }) => (
                <a
                  href={href}
                  className="text-[var(--accent)] hover:underline"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {children}
                </a>
              ),
              ul: ({ children }) => (
                <ul className="list-disc list-inside mb-3 text-[var(--text1)] space-y-1">
                  {children}
                </ul>
              ),
              ol: ({ children }) => (
                <ol className="list-decimal list-inside mb-3 text-[var(--text1)] space-y-1">
                  {children}
                </ol>
              ),
              blockquote: ({ children }) => (
                <blockquote className="border-l-2 border-[var(--accent)] pl-4 my-3 text-[var(--text1)] italic">
                  {children}
                </blockquote>
              ),
            }}
          >
            {part}
          </ReactMarkdown>
        );
      })}
    </div>
  );
}
