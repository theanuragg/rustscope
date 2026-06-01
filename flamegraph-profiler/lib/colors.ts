import type { FrameLayer, ChartType, LayoutFrame } from "@/types/profiler";

function hashStr(s: string): number {
  let h = 0;
  for (let i = 0; i < s.length; i++) {
    h = ((h << 5) - h + s.charCodeAt(i)) | 0;
  }
  return Math.abs(h);
}

const HUE_RANGES: Record<FrameLayer, [number, number]> = {
  kernel:  [0, 20],
  std:     [25, 45],
  runtime: [15, 35],
  crate:   [200, 280],
  dep:     [160, 200],
  alloc:   [100, 140],
  unknown: [40, 60],
};

function hsl(h: number, s: number, l: number): string {
  return `hsl(${h}, ${s}%, ${l}%)`;
}

function textColorForBg(h: number, l: number): string {
  return l < 50 ? "rgba(255,255,255,0.85)" : "rgba(0,0,0,0.75)";
}

export function frameColor(
  frame: LayoutFrame | { name: string; layer: FrameLayer; totalPct: number },
  chartType: ChartType,
  opts: { isSearchHit?: boolean; isSearchActive?: boolean } = {}
): { bg: string; text: string } {
  if (opts.isSearchActive) {
    if (opts.isSearchHit) {
      return { bg: "#f5c400", text: "#1a1000" };
    }
    return { bg: chartType === "icicle" ? "#c8d8ec" : "#e8d8c8", text: "transparent" };
  }

  const hotness = Math.min(frame.totalPct / 100, 1);

  if (chartType === "icicle") {
    const [hMin, hMax] = HUE_RANGES[frame.layer];
    const hue = hMin + hashStr(frame.name) % (hMax - hMin);
    const lightness = 30 + hotness * 40;
    const saturation = 40 + hotness * 40;
    return {
      bg: hsl(hue, saturation, lightness),
      text: textColorForBg(hue, lightness),
    };
  }

  const [hMin, hMax] = HUE_RANGES[frame.layer];
  const hue = hMin + hashStr(frame.name) % (hMax - hMin);
  const saturation = 70 + hotness * 30;
  const lightness = 55 - hotness * 30;
  return {
    bg: hsl(hue, saturation, lightness),
    text: textColorForBg(hue, lightness),
  };
}

export function accentColor(chartType: ChartType): string {
  return chartType === "icicle" ? "#1560b0" : "#d04800";
}

export function legendEntries(chartType: ChartType): Array<{
  bg: string; layer: FrameLayer; label: string
}> {
  const entries = [
    { layer: "kernel" as FrameLayer,  label: "kernel / syscall" },
    { layer: "std" as FrameLayer,     label: "std / core / alloc" },
    { layer: "runtime" as FrameLayer, label: "async runtime (tokio…)" },
    { layer: "crate" as FrameLayer,   label: "your crate" },
    { layer: "dep" as FrameLayer,     label: "dependencies" },
    { layer: "alloc" as FrameLayer,   label: "allocator" },
    { layer: "unknown" as FrameLayer, label: "unknown / inlined" },
  ].map((e) => ({
    ...e,
    ...frameColor({ name: "", layer: e.layer, totalPct: 0.5 }, chartType),
  }));
  return entries;
}
