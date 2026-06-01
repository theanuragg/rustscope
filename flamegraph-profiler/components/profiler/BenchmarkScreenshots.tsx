"use client";

import React, { useCallback, useRef, useState } from "react";
import clsx from "clsx";

interface Props {
  isOpen: boolean;
  onClose: () => void;
}

export function BenchmarkScreenshots({ isOpen, onClose }: Props) {
  const [screenshots, setScreenshots] = useState<string[]>([]);
  const inputRef = useRef<HTMLInputElement>(null);
  const [selectedIdx, setSelectedIdx] = useState<number | null>(null);

  const loadScreenshots = useCallback((files: FileList | null) => {
    if (!files) return;
    for (const f of Array.from(files)) {
      if (f.type.startsWith("image/")) {
        const reader = new FileReader();
        reader.onload = (e) => {
          const dataUrl = e.target?.result as string;
          if (dataUrl) {
            setScreenshots((prev) => [...prev, dataUrl]);
          }
        };
        reader.readAsDataURL(f);
      }
    }
  }, []);

  const onDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    loadScreenshots(e.dataTransfer.files);
  }, [loadScreenshots]);

  const onDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
  }, []);

  const removeScreenshot = useCallback((idx: number) => {
    setScreenshots((prev) => prev.filter((_, i) => i !== idx));
    setSelectedIdx((prev) => (prev === idx ? null : prev));
  }, []);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/40 flex items-center justify-center" onClick={onClose}>
      <div
        className="bg-[var(--bg1)] border border-[var(--border2)] w-[800px] max-w-[90vw] max-h-[85vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="h-[28px] bg-[var(--bg1)] border-b border-[var(--border2)] flex items-center px-3 shrink-0">
          <span className="text-[11px] text-[var(--text0)] font-medium">Benchmark Screenshots</span>
          <div className="ml-auto flex items-center gap-2">
            <button
              onClick={() => inputRef.current?.click()}
              className="tracy-button text-[10px]"
            >
              + ADD
            </button>
            <button onClick={onClose} className="tracy-button text-[10px]">✕</button>
          </div>
        </div>
        <input
          ref={inputRef}
          type="file"
          accept="image/*"
          multiple
          className="hidden"
          onChange={(e) => loadScreenshots(e.target.files)}
        />

        {/* Body */}
        <div className="flex-1 overflow-hidden flex flex-col">
          {screenshots.length === 0 ? (
            <div
              onDrop={onDrop}
              onDragOver={onDragOver}
              className="flex-1 flex items-center justify-center border-2 border-dashed border-[var(--border2)] m-4 rounded cursor-pointer hover:border-[var(--accent)] transition-colors"
              onClick={() => inputRef.current?.click()}
            >
              <div className="text-center">
                <div className="text-[var(--text2)] text-[24px] mb-2">🖼</div>
                <div className="text-[var(--text3)] text-[11px]">
                  drop benchmark screenshots or click to add
                </div>
              </div>
            </div>
          ) : (
            <div className="flex flex-1 overflow-hidden">
              {/* Thumbnail strip */}
              <div className="w-[160px] border-r border-[var(--border2)] overflow-y-auto p-2 space-y-2 shrink-0">
                {screenshots.map((ss, i) => (
                  <div
                    key={i}
                    onClick={() => setSelectedIdx(i)}
                    className={clsx(
                      "relative group cursor-pointer border-2 rounded overflow-hidden",
                      selectedIdx === i
                        ? "border-[var(--accent)]"
                        : "border-transparent hover:border-[var(--border2)]"
                    )}
                  >
                    <img src={ss} alt="" className="w-full h-auto object-cover" />
                    <button
                      onClick={(e) => { e.stopPropagation(); removeScreenshot(i); }}
                      className="absolute top-0.5 right-0.5 w-4 h-4 bg-red-500/80 text-white rounded-full text-[8px] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                    >
                      ✕
                    </button>
                  </div>
                ))}
                <button
                  onClick={() => inputRef.current?.click()}
                  className="w-full h-[60px] border-2 border-dashed border-[var(--border2)] rounded flex items-center justify-center text-[var(--text3)] text-[20px] hover:border-[var(--accent)] transition-colors"
                >
                  +
                </button>
              </div>
              {/* Preview */}
              <div className="flex-1 flex items-center justify-center p-4 bg-black/20 overflow-auto">
                {selectedIdx !== null ? (
                  <img
                    src={screenshots[selectedIdx]}
                    alt={`Benchmark ${selectedIdx + 1}`}
                    className="max-w-full max-h-full object-contain rounded shadow-lg"
                  />
                ) : (
                  <div className="text-[var(--text3)] text-[11px]">select a screenshot</div>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Status bar */}
        {screenshots.length > 0 && (
          <div className="h-[20px] bg-[var(--bg0)] border-t border-[var(--border)] flex items-center px-3 shrink-0">
            <span className="text-[10px] text-[var(--text2)]">
              {screenshots.length} screenshot{screenshots.length !== 1 ? "s" : ""}
            </span>
          </div>
        )}
      </div>
    </div>
  );
}
