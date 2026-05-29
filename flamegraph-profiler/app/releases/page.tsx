import React from "react";
import { MarkdownRenderer } from "@/components/MarkdownRenderer";
import { readdirSync, readFileSync } from "fs";
import { join } from "path";

export function generateMetadata() {
  return {
    title: "Releases · RustScope",
    description: "RustScope release notes and version history.",
  };
}

// Read all release files from the RELEASES directory
function getReleases() {
  const releasesDir = join(process.cwd(), "..", "RELEASES");

  try {
    const files = readdirSync(releasesDir)
      .filter((f) => f.endsWith(".md"))
      .sort()
      .reverse(); // Latest first

    return files.map((file) => {
      const content = readFileSync(join(releasesDir, file), "utf-8");
      const version = file.replace(".md", "");
      return { version, content, file };
    });
  } catch (error) {
    console.error("Failed to read releases:", error);
    return [];
  }
}

export default function ReleasesPage() {
  const releases = getReleases();

  return (
    <div className="min-h-screen bg-[var(--bg0)] text-[var(--text0)]">
      <div className="max-w-5xl mx-auto px-6 py-8">
        <div className="mb-6">
          <a
            href="/"
            className="text-[var(--accent)] hover:underline text-sm inline-flex items-center gap-1"
          >
            ← Back to Profiler
          </a>
        </div>

        <div className="mb-8">
          <h1 className="text-2xl font-bold text-[var(--text0)] mb-2">
            Release Notes
          </h1>
          <p className="text-[var(--text1)] text-sm">
            Version history and release notes for RustScope.
          </p>
        </div>

        {releases.length === 0 ? (
          <div className="bg-[var(--bg1)] border border-[var(--border)] rounded p-8 text-center">
            <p className="text-[var(--text1)]">
              No release notes found.
            </p>
          </div>
        ) : (
          <div className="space-y-8">
            {releases.map((release) => (
              <div
                key={release.version}
                className="bg-[var(--bg1)] border border-[var(--border)] rounded-lg overflow-hidden"
              >
                <div className="border-b border-[var(--border)] px-6 py-3 bg-[var(--bg2)]">
                  <h2 className="text-lg font-semibold text-[var(--text0)]">
                    {release.version}
                  </h2>
                </div>
                <div className="p-6 md:p-8">
                  <MarkdownRenderer content={release.content} />
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
