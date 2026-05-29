import React from "react";
import { MarkdownRenderer } from "@/components/MarkdownRenderer";
import { readFileSync } from "fs";
import { join } from "path";

export function generateMetadata() {
  return {
    title: "About · RustScope",
    description:
      "Learn about RustScope - Unified performance profiling infrastructure for Rust systems.",
  };
}

export default function AboutPage() {
  // Read the README.md content at build time
  const readmePath = join(process.cwd(), "..", "README.md");
  let readmeContent = "";

  try {
    readmeContent = readFileSync(readmePath, "utf-8");
  } catch (error) {
    console.error("Failed to read README.md:", error);
    readmeContent = "# Error\n\nFailed to load README.md content.";
  }

  return (
    <div className="h-screen bg-[var(--bg0)] text-[var(--text0)] flex flex-col">
      <div className="flex-1 overflow-y-auto">
        <div className="max-w-5xl mx-auto px-6 py-8">
          <div className="mb-6">
            <a
              href="/"
              className="text-[var(--accent)] hover:underline text-sm inline-flex items-center gap-1"
            >
              ← Back to Profiler
            </a>
          </div>

          <div className="bg-[var(--bg1)] border border-[var(--border)] rounded p-6 md:p-8">
            <MarkdownRenderer content={readmeContent} />
          </div>
        </div>
      </div>
    </div>
  );
}
