import React from "react";
import Link from "next/link";

export function Footer() {
  return (
    <footer className="w-full border-t border-[var(--border)] bg-[var(--bg1)]">
      <div className="max-w-7xl mx-auto px-6 py-4 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
        <div className="text-[var(--text2)]">
          <span>RustScope v0.5.0</span>
          <span className="mx-2">·</span>
          <span>Unified Performance Profiling</span>
        </div>

        <nav className="flex items-center gap-4">
          <Link
            href="/about"
            className="text-[var(--text1)] hover:text-[var(--accent)] transition-colors"
          >
            About
          </Link>
          <Link
            href="/plans"
            className="text-[var(--accent)] hover:text-[var(--accent)] transition-colors font-semibold"
          >
            Plans
          </Link>
          <Link
            href="/releases"
            className="text-[var(--text1)] hover:text-[var(--accent)] transition-colors"
          >
            Releases
          </Link>
          <a
            href="https://github.com/anurag/rustscope"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[var(--text1)] hover:text-[var(--accent)] transition-colors"
          >
            GitHub
          </a>
        </nav>

        <div className="text-[var(--text2)]">
          <span>MIT License</span>
        </div>
      </div>
    </footer>
  );
}
