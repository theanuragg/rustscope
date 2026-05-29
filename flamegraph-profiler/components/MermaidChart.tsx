"use client";

import React, { useEffect, useRef, useState } from "react";
import mermaid from "mermaid";

interface MermaidChartProps {
  chart: string;
}

export function MermaidChart({ chart }: MermaidChartProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [svg, setSvg] = useState<string>("");

  useEffect(() => {
    mermaid.initialize({
      startOnLoad: false,
      theme: "dark",
      themeVariables: {
        primaryColor: "#7c6fe0",
        primaryTextColor: "#e8e6df",
        primaryBorderColor: "#2a2a35",
        lineColor: "#5c5a55",
        secondaryColor: "#1a1a1f",
        tertiaryColor: "#131316",
        background: "#0d0d0f",
        mainBkg: "#131316",
        nodeBorder: "#2a2a35",
        clusterBkg: "#1a1a1f",
        titleColor: "#e8e6df",
        edgeLabelBackground: "#131316",
        actorBkg: "#1a1a1f",
        actorBorder: "#2a2a35",
        actorTextColor: "#e8e6df",
        actorLineColor: "#5c5a55",
        signalColor: "#e8e6df",
        signalTextColor: "#e8e6df",
        labelBoxBkgColor: "#131316",
        labelTextColor: "#e8e6df",
        loopTextColor: "#e8e6df",
        noteBorderColor: "#2a2a35",
        noteBkgColor: "#1a1a1f",
        noteTextColor: "#e8e6df",
        activationBorderColor: "#2a2a35",
        activationBkgColor: "#131316",
      },
    });

    const renderChart = async () => {
      if (containerRef.current) {
        try {
          const id = `mermaid-${Math.random().toString(36).substring(2, 9)}`;
          const { svg } = await mermaid.render(id, chart);
          setSvg(svg);
        } catch (error) {
          console.error("Mermaid rendering error:", error);
        }
      }
    };

    renderChart();
  }, [chart]);

  return (
    <div ref={containerRef} className="my-4 flex justify-center">
      <div dangerouslySetInnerHTML={{ __html: svg }} />
    </div>
  );
}
