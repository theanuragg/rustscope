import React from "react";
import { MermaidChart } from "@/components/MermaidChart";

export function generateMetadata() {
  return {
    title: "Plans · RustScope",
    description:
      "RustScope development roadmap — engineering plans, grant update, and workstream deep-dives.",
  };
}

export default function PlansPage() {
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

          <div className="bg-[var(--bg1)] border border-[var(--border)] rounded-lg">
            <div className="px-6 py-4 md:px-10 md:py-6">

            {/* ─── HEADER ─── */}
            <div className="mb-2 text-[var(--text2)] text-xs font-mono">
              EDITION #1 · JUNE 2026
            </div>
            <h1 className="text-2xl font-bold text-[var(--text0)] mb-1">
              RustScope Engineering Update
            </h1>
            <p className="text-sm text-[var(--text2)] mb-8">
              8 min read
            </p>

            {/* ─── FROM THE EDITOR ─── */}
            <section className="mb-10">
              <h2 className="text-lg font-semibold text-[var(--text0)] mb-3 border-b border-[var(--border)] pb-2">
                From the Editor
              </h2>
              <p className="text-sm text-[var(--text1)] leading-relaxed mb-3">
                We raised <strong className="text-[var(--text0)]">$5,000 from Superteam Solana</strong> to
                accelerate RustScope toward v1.0. This grant funds the critical-path workstreams outlined
                below — timeline correlation, hotspot capture reliability, CI/CD integration, continuous
                profiling, distributed tracing, and export interop.
              </p>
              <p className="text-sm text-[var(--text1)] leading-relaxed">
                Think of this as the public engineering journal for RustScope. Every section outlines a
                concrete problem, the target architecture (with DFDs), the implementation plan, and what
                success looks like.
              </p>
            </section>

            {/* ─── GRANT ─── */}
            <section className="mb-10">
              <h2 className="text-lg font-semibold text-[var(--text0)] mb-3 border-b border-[var(--border)] pb-2">
                Grant: Superteam Solana
              </h2>
              <div className="overflow-x-auto mb-3">
                <table className="w-full border-collapse border border-[var(--border)] text-xs">
                  <tbody>
                    <tr>
                      <td className="border border-[var(--border)] bg-[var(--bg2)] px-3 py-2 font-medium text-[var(--text0)] w-1/4">
                        Amount
                      </td>
                      <td className="border border-[var(--border)] px-3 py-2 text-[var(--text1)]">
                        <strong className="text-[var(--accent)]">$5,000 USDG</strong>
                      </td>
                    </tr>
                    <tr>
                      <td className="border border-[var(--border)] bg-[var(--bg2)] px-3 py-2 font-medium text-[var(--text0)]">
                        Program
                      </td>
                      <td className="border border-[var(--border)] px-3 py-2 text-[var(--text1)]">
                        Superteam Solana — Agentic Engineering Grant
                      </td>
                    </tr>
                    <tr>
                      <td className="border border-[var(--border)] bg-[var(--bg2)] px-3 py-2 font-medium text-[var(--text0)]">
                        Purpose
                      </td>
                      <td className="border border-[var(--border)] px-3 py-2 text-[var(--text1)]">
                        Production-readiness for RustScope: CI/CD regression gating, OTel distributed
                        tracing interop, and continuous profiling ring buffer.
                      </td>
                    </tr>
                    <tr>
                      <td className="border border-[var(--border)] bg-[var(--bg2)] px-3 py-2 font-medium text-[var(--text0)]">
                        Deliverable
                      </td>
                      <td className="border border-[var(--border)] px-3 py-2 text-[var(--text1)]">
                        v1.0 release with frozen schema, GitHub Actions / GitLab CI templates, and
                        OpenTelemetry export.
                      </td>
                    </tr>
                    <tr>
                      <td className="border border-[var(--border)] bg-[var(--bg2)] px-3 py-2 font-medium text-[var(--text0)]">
                        Timeline
                      </td>
                      <td className="border border-[var(--border)] px-3 py-2 text-[var(--text1)]">
                        8 weeks (June — August 2026)
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <p className="text-sm text-[var(--text1)] leading-relaxed">
                This grant directly funds <strong className="text-[var(--text0)]">Phases 2 &amp; 3</strong> of the
                v1.0 roadmap. Milestones and progress will be posted here as we ship.
              </p>
            </section>

            {/* ─── 1. TIMELINE CORRELATION ─── */}
            <section className="mb-10">
              <h2 className="text-lg font-semibold text-[var(--text0)] mb-3 border-b border-[var(--border)] pb-2">
                1. Timeline Correlation Engine
              </h2>
              <p className="text-sm text-[var(--text1)] leading-relaxed mb-2">
                <strong className="text-[var(--text0)]">Problem:</strong> RustScope captures process metrics
                (CPU, memory, threads) and function hotspots, but they are <em className="text-[var(--text0)]">not correlated
                in time</em>. You see a memory spike happened, but you cannot click it to reveal which
                function caused it.
              </p>
              <p className="text-sm text-[var(--text1)] leading-relaxed mb-4">
                <strong className="text-[var(--text0)]">Goal:</strong> Build a time-correlated session analysis
                engine where every spike, plateau, and dip in system metrics maps to the exact functions
                dominating that window.
              </p>

              <h3 className="text-sm font-semibold text-[var(--text0)] mb-2 uppercase tracking-wide">
                DFD — Correlation Pipeline
              </h3>
              <MermaidChart chart={`
graph LR
    subgraph Input["Sampling Loop"]
        PS[Process Samples<br/>CPU/Mem/Threads]
        FS[Function Snapshots<br/>Top-5 by self_ns]
    end
    subgraph Engine["Correlation Engine"]
        EW[Event Window Detector<br/>WINDOW_PADDING = 500ms]
        AG[Aggregator<br/>sum self_ns per function]
        RK[Ranker<br/>sort → top 5]
        CB[Crate Breakdown<br/>aggregate by crate]
    end
    subgraph Output["ProfileSession"]
        CW[CorrelatedWindow[]]
    end
    PS --> EW
    FS --> EW
    EW --> AG
    AG --> RK
    RK --> CW
    AG --> CB
    CB --> CW
              `} />

              <div className="overflow-x-auto my-4">
                <table className="w-full border-collapse border border-[var(--border)] text-xs">
                  <thead>
                    <tr>
                      <th className="border border-[var(--border)] bg-[var(--bg2)] px-3 py-2 text-left font-medium text-[var(--text0)]">Component</th>
                      <th className="border border-[var(--border)] bg-[var(--bg2)] px-3 py-2 text-left font-medium text-[var(--text0)]">Change</th>
                      <th className="border border-[var(--border)] bg-[var(--bg2)] px-3 py-2 text-left font-medium text-[var(--text0)]">Location</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td className="border border-[var(--border)] px-3 py-2 text-[var(--accent)]"><code>SamplingState</code></td>
                      <td className="border border-[var(--border)] px-3 py-2 text-[var(--text1)]">Add function_snapshots + correlation_map</td>
                      <td className="border border-[var(--border)] px-3 py-2 text-[var(--text1)]"><code>rustscope-cli/src/profiler/mod.rs</code></td>
                    </tr>
                    <tr>
                      <td className="border border-[var(--border)] px-3 py-2 text-[var(--accent)]"><code>CorrelatedWindow</code></td>
                      <td className="border border-[var(--border)] px-3 py-2 text-[var(--text1)]">New struct with window + top functions + crate breakdown</td>
                      <td className="border border-[var(--border)] px-3 py-2 text-[var(--text1)]"><code>rustscope/src/output/schema.rs</code></td>
                    </tr>
                    <tr>
                      <td className="border border-[var(--border)] px-3 py-2 text-[var(--accent)]"><code>TimelineCanvas.tsx</code></td>
                      <td className="border border-[var(--border)] px-3 py-2 text-[var(--text1)]">Clickable spike markers, brush selection, correlation panel</td>
                      <td className="border border-[var(--border)] px-3 py-2 text-[var(--text1)]"><code>flamegraph-profiler/components/</code></td>
                    </tr>
                    <tr>
                      <td className="border border-[var(--border)] px-3 py-2 text-[var(--accent)]">CLI flags</td>
                      <td className="border border-[var(--border)] px-3 py-2 text-[var(--text1)]"><code>--enable-snapshots</code>, <code>--snapshot-interval</code>, <code>--correlation-padding-ms</code></td>
                      <td className="border border-[var(--border)] px-3 py-2 text-[var(--text1)]"><code>rustscope-cli/src/main.rs</code></td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <div className="bg-[var(--bg2)] border border-[var(--border)] rounded p-3 text-sm">
                <span className="text-[var(--text2)] uppercase tracking-wide text-xs font-medium">Success:</span>
                <span className="text-[var(--text1)] ml-2">
                  Click a memory spike → see top-5 functions + crate breakdown within <strong className="text-[var(--accent)]">&lt;100ms</strong>.
                </span>
              </div>
            </section>

            {/* ─── 2. HOTSPOT CAPTURE ─── */}
            <section className="mb-10">
              <h2 className="text-lg font-semibold text-[var(--text0)] mb-3 border-b border-[var(--border)] pb-2">
                2. Hotspot Capture Overhaul
              </h2>
              <p className="text-sm text-[var(--text1)] leading-relaxed mb-2">
                <strong className="text-[var(--text0)]">Problem:</strong> macOS <code className="text-[var(--accent)]">sample</code> has SIP
                restrictions and fragile symbol extraction. Linux <code className="text-[var(--accent)]">perf</code> works
                but symbolization fails for Rust binaries without debug symbols.
              </p>
              <p className="text-sm text-[var(--text1)] leading-relaxed mb-4">
                <strong className="text-[var(--text0)]">Target:</strong> <strong className="text-[var(--accent)]">&gt;90% successful symbolization</strong> on both
                platforms for real-world Rust binaries.
              </p>

              <h3 className="text-sm font-semibold text-[var(--text0)] mb-2 uppercase tracking-wide">
                DFD — Symbol Resolution Fallback Chain
              </h3>
              <MermaidChart chart={`
graph TB
    subgraph macOS["macOS Symbol Resolution"]
        SAMPLE["sample command<br/>(primary)"] -->|fails| ATOS["xcrun atos<br/>(fallback 1)"]
        ATOS -->|fails| SHIM["rustscope-symbolizer<br/>dladdr() C shim<br/>(fallback 2)"]
        SHIM -->|fails| LINKEDIT["__LINKEDIT parse<br/>(last resort)"]
    end
    subgraph Linux["Linux Symbol Resolution"]
        PERF["perf record + script<br/>(primary)"] -->|fails| DL["dl_iterate_phdr<br/>ELF symbol walk<br/>(fallback 1)"]
        DL -->|fails| DEBUG["debuginfod<br/>on-demand .debug fetch<br/>(fallback 2)"]
    end
    subgraph Shared["Shared Demangling"]
        RUSTC["rustc-demangle<br/>crate"]
        GENERICS["Generic monomorph<br/>→ foo::&lt;u32&gt;"]
        CLOSURES["Closure naming<br/>→ {{closure}}"]
    end
    macOS --> RUSTC
    Linux --> RUSTC
    RUSTC --> GENERICS
    RUSTC --> CLOSURES
              `} />

              <h3 className="text-sm font-semibold text-[var(--text0)] mb-2 mt-4 uppercase tracking-wide">
                Code
              </h3>

              <div className="mb-3">
                <div className="text-xs text-[var(--text2)] mb-1">macOS — atos integration</div>
                <pre className="bg-[var(--bg2)] border border-[var(--border)] rounded p-3 overflow-x-auto text-xs text-[var(--text1)]">
{`fn resolve_symbols_with_atos(pid: u32, addresses: &[u64]) -> HashMap<u64, String> {
    let mut cmd = Command::new("xcrun");
    cmd.arg("atos").arg("-p").arg(pid.to_string())
       .arg("-fullPath")
       .stdin(Stdio::piped()).stdout(Stdio::piped());
    let mut child = cmd.spawn()?;
    // feed addresses via stdin, parse "symbol + offset" output
}`}
                </pre>
              </div>

              <div className="mb-3">
                <div className="text-xs text-[var(--text2)] mb-1">Linux — direct <code className="text-[var(--accent)]">perf_event_open</code> + <code className="text-[var(--accent)]">dl_iterate_phdr</code></div>
                <pre className="bg-[var(--bg2)] border border-[var(--border)] rounded p-3 overflow-x-auto text-xs text-[var(--text1)]">
{`pub struct SymbolDB {
    symbols: HashMap<u64, (String, String)>,
}
impl SymbolDB {
    pub fn from_self() -> Self {
        unsafe { libc::dl_iterate_phdr(Some(Self::callback), ...) }
    }
}`}
                </pre>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full border-collapse border border-[var(--border)] text-xs">
                  <thead>
                    <tr>
                      <th className="border border-[var(--border)] bg-[var(--bg2)] px-3 py-2 text-left font-medium text-[var(--text0)]">Test</th>
                      <th className="border border-[var(--border)] bg-[var(--bg2)] px-3 py-2 text-left font-medium text-[var(--text0)]">macOS</th>
                      <th className="border border-[var(--border)] bg-[var(--bg2)] px-3 py-2 text-left font-medium text-[var(--text0)]">Linux</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr><td className="border border-[var(--border)] px-3 py-2 text-[var(--text1)]">Short-lived process (&lt;100ms)</td><td className="border border-[var(--border)] px-3 py-2"><span className="text-[var(--ok)]">Done</span></td><td className="border border-[var(--border)] px-3 py-2"><span className="text-[var(--ok)]">Done</span></td></tr>
                    <tr><td className="border border-[var(--border)] px-3 py-2 text-[var(--text1)]">Stripped binary</td><td className="border border-[var(--border)] px-3 py-2 text-[var(--text1)]">fallback</td><td className="border border-[var(--border)] px-3 py-2 text-[var(--text1)]">fallback</td></tr>
                    <tr><td className="border border-[var(--border)] px-3 py-2 text-[var(--text1)]">Closure + generics</td><td className="border border-[var(--border)] px-3 py-2 text-[var(--text1)]">&gt;85% correct</td><td className="border border-[var(--border)] px-3 py-2 text-[var(--text1)]">&gt;85% correct</td></tr>
                    <tr><td className="border border-[var(--border)] px-3 py-2 text-[var(--text1)]">Container (Docker)</td><td className="border border-[var(--border)] px-3 py-2 text-[var(--text2)]">N/A</td><td className="border border-[var(--border)] px-3 py-2"><span className="text-[var(--ok)]">Done</span></td></tr>
                    <tr><td className="border border-[var(--border)] px-3 py-2 text-[var(--text1)]">debuginfod fetch</td><td className="border border-[var(--border)] px-3 py-2 text-[var(--text2)]">N/A</td><td className="border border-[var(--border)] px-3 py-2 text-[var(--text1)]">opt-in</td></tr>
                  </tbody>
                </table>
              </div>
            </section>

            {/* ─── 3. CI/CD INTEGRATION ─── */}
            <section className="mb-10">
              <h2 className="text-lg font-semibold text-[var(--text0)] mb-3 border-b border-[var(--border)] pb-2">
                3. CI/CD Integration &amp; Regression Gating
              </h2>
              <p className="text-sm text-[var(--text1)] leading-relaxed mb-2">
                <strong className="text-[var(--text0)]">Problem:</strong> RustScope has a <code className="text-[var(--accent)]">compare</code> CLI mode
                but no turnkey CI/CD templates. Teams want performance regression gating with minimal config.
              </p>
              <p className="text-sm text-[var(--text1)] leading-relaxed mb-4">
                <strong className="text-[var(--text0)]">Goal:</strong> Production-ready CI templates that automatically
                profile before/after, compare, and report as PR comments or MR widgets.
              </p>

              <h3 className="text-sm font-semibold text-[var(--text0)] mb-2 uppercase tracking-wide">
                DFD — CI/CD Pipeline Flow
              </h3>
              <MermaidChart chart={`
graph LR
    PR[PR Opened] --> GHA[GitHub Action<br/>rustscope/action]
    PR --> GLC[GitLab Component<br/>rustscope-performance]
    GHA --> BASE[Checkout main<br/>Profile → baseline.json]
    GHA --> HEAD[Checkout PR<br/>Profile → current.json]
    GHA --> COMP[rustscope compare<br/>--threshold 10]
    COMP --> DIFF[diff.json]
    DIFF --> COMMENT[PR Comment<br/>Regression Report]
    DIFF --> EXIT[Exit code<br/>0 = pass, 1 = fail]
    COMMENT --> REVIEWER[Reviewer sees table + severity]
    GLC --> MR[MR Widget<br/>Performance score 0-100]
              `} />

              <h3 className="text-sm font-semibold text-[var(--text0)] mb-2 mt-4 uppercase tracking-wide">
                Action Definition
              </h3>
              <pre className="bg-[var(--bg2)] border border-[var(--border)] rounded p-3 overflow-x-auto text-xs text-[var(--text1)] mb-4">
{`# .github/actions/rustscope/action.yml
name: "RustScope Performance Check"
inputs:
  threshold:   { default: "10" }
  fail-on:     { default: "critical" }
runs:
  using: "docker"
  image: "ghcr.io/anurag/rustscope-action:latest"`}
              </pre>

              <h3 className="text-sm font-semibold text-[var(--text0)] mb-2 uppercase tracking-wide">
                New <code className="text-[var(--accent)]">--ci-output</code> Flag
              </h3>
              <pre className="bg-[var(--bg2)] border border-[var(--border)] rounded p-3 overflow-x-auto text-xs text-[var(--text1)] mb-4">
{`rustscope --compare-baseline base.json --compare-current curr.json --ci-output github
rustscope --compare-baseline base.json --compare-current curr.json --ci-output gitlab
rustscope --compare-baseline base.json --compare-current curr.json --ci-output json`}
              </pre>

              <h3 className="text-sm font-semibold text-[var(--text0)] mb-2 uppercase tracking-wide">
                Statistical Significance (Welch&apos;s t-test)
              </h3>
              <pre className="bg-[var(--bg2)] border border-[var(--border)] rounded p-3 overflow-x-auto text-xs text-[var(--text1)] mb-4">
{`pub fn compare_with_significance(
    baseline: &[f64],
    current: &[f64],
    threshold: f64,
) -> RegressionResult {
    let t_stat = welch_t_test(baseline, current);
    let p_value = students_t_cdf(t_stat, df);
    // Only flag if: pct_change > threshold AND p_value < 0.05
}`}
              </pre>

              <div className="bg-[var(--bg2)] border border-[var(--border)] rounded p-3 text-sm">
                <span className="text-[var(--text2)] uppercase tracking-wide text-xs font-medium">Success:</span>
                <span className="text-[var(--text1)] ml-2">
                  <strong className="text-[var(--accent)]">&lt;5 min setup</strong>, <strong className="text-[var(--accent)]">&lt;5% false positives</strong>,
                  and a PR comment that 90% of devs understand without reading docs.
                </span>
              </div>
            </section>

            {/* ─── 4. CONTINUOUS PROFILING ─── */}
            <section className="mb-10">
              <h2 className="text-lg font-semibold text-[var(--text0)] mb-3 border-b border-[var(--border)] pb-2">
                4. Continuous Profiling Ring Buffer
              </h2>
              <p className="text-sm text-[var(--text1)] leading-relaxed mb-2">
                <strong className="text-[var(--text0)]">Problem:</strong> Current profiling is session-based
                (start → stop → analyze). For production debugging, we need continuous, low-overhead
                profiling that retains the last N minutes and lets you &quot;go back in time.&quot;
              </p>
              <p className="text-sm text-[var(--text1)] leading-relaxed mb-4">
                <strong className="text-[var(--text0)]">Goal:</strong> Ring-buffer continuous profiler at
                <strong className="text-[var(--accent)]"> &lt;1% CPU overhead</strong>.
              </p>

              <h3 className="text-sm font-semibold text-[var(--text0)] mb-2 uppercase tracking-wide">
                DFD — Ring Buffer Architecture
              </h3>
              <MermaidChart chart={`
graph TB
    subgraph Target["Target Process"]
        APP[Application Code]
        SIGPROF[SIGPROF Handler<br/>100Hz]
    end
    subgraph CLI["RustScope CLI"]
        ST[Sampling Thread<br/>push sample → buffer]
        RB[Lock-Free Ring Buffer<br/>2MB fixed · mmap'd]
        AT[Analysis Thread<br/>pop sample → accumulate]
        SH[Signal Handler<br/>SIGUSR1 = flush<br/>SIGUSR2 = clear]
        DSK[Flush → JSON<br/>rustscope-continuous.json]
    end
    SIGPROF -->|perf_event_open| ST
    ST -->|AtomicU64 push| RB
    RB -->|AtomicU64 pop| AT
    SH -->|trigger| RB
    SH -->|trigger| DSK
    AT -->|materialize| DSK
              `} />

              <h3 className="text-sm font-semibold text-[var(--text0)] mb-2 mt-4 uppercase tracking-wide">
                Lock-Free Ring Buffer
              </h3>
              <pre className="bg-[var(--bg2)] border border-[var(--border)] rounded p-3 overflow-x-auto text-xs text-[var(--text1)] mb-4">
{`struct LockFreeRingBuffer {
    buffer: *mut SampleEntry,          // mmap'd
    capacity: usize,
    write_pos: AtomicU64,              // sampling thread only
    read_pos: AtomicU64,               // analysis thread only
}
impl LockFreeRingBuffer {
    fn push(&self, entry: &SampleEntry) -> bool {
        let wp = self.write_pos.load(Ordering::Relaxed);
        let rp = self.read_pos.load(Ordering::Acquire);
        if wp.wrapping_sub(rp) >= (self.capacity - 1) as u64 {
            return false; // buffer full, drop
        }
        unsafe { *self.buffer.add((wp % self.capacity as u64) as usize) = *entry; }
        self.write_pos.store(wp.wrapping_add(1), Ordering::Release);
        true
    }
}`}
              </pre>

              <h3 className="text-sm font-semibold text-[var(--text0)] mb-2 uppercase tracking-wide">
                CLI Usage
              </h3>
              <pre className="bg-[var(--bg2)] border border-[var(--border)] rounded p-3 overflow-x-auto text-xs text-[var(--text1)] mb-4">
{`# 60-minute retention, 8MB buffer
rustscope --pid 12345 --continuous --retention-minutes 60 --buffer-mb 8

# Signal-based control
kill -USR1 <rustscope-pid>  # flush buffer → JSON
kill -USR2 <rustscope-pid>  # clear buffer`}
              </pre>

              <div className="overflow-x-auto">
                <table className="w-full border-collapse border border-[var(--border)] text-xs">
                  <thead>
                    <tr>
                      <th className="border border-[var(--border)] bg-[var(--bg2)] px-3 py-2 text-left font-medium text-[var(--text0)]">Component</th>
                      <th className="border border-[var(--border)] bg-[var(--bg2)] px-3 py-2 text-left font-medium text-[var(--text0)]">Budget</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr><td className="border border-[var(--border)] px-3 py-2 text-[var(--text1)]">Sampling thread CPU</td><td className="border border-[var(--border)] px-3 py-2 text-[var(--accent)]">&lt;0.5%</td></tr>
                    <tr><td className="border border-[var(--border)] px-3 py-2 text-[var(--text1)]">Ring buffer memory</td><td className="border border-[var(--border)] px-3 py-2 text-[var(--text1)]">2MB (default)</td></tr>
                    <tr><td className="border border-[var(--border)] px-3 py-2 text-[var(--text1)]">Analysis thread CPU</td><td className="border border-[var(--border)] px-3 py-2 text-[var(--accent)]">&lt;1%</td></tr>
                    <tr><td className="border border-[var(--border)] px-3 py-2 text-[var(--text1)]">Flush latency (SIGUSR1)</td><td className="border border-[var(--border)] px-3 py-2 text-[var(--accent)]">&lt;1s</td></tr>
                    <tr><td className="border border-[var(--border)] px-3 py-2 text-[var(--text1)]">Data loss (buffer full)</td><td className="border border-[var(--border)] px-3 py-2 text-[var(--accent)]">&lt;1%</td></tr>
                  </tbody>
                </table>
              </div>
            </section>

            {/* ─── 5. OPENTELEMETRY ─── */}
            <section className="mb-10">
              <h2 className="text-lg font-semibold text-[var(--text0)] mb-3 border-b border-[var(--border)] pb-2">
                5. OpenTelemetry Distributed Tracing
              </h2>
              <p className="text-sm text-[var(--text1)] leading-relaxed mb-2">
                <strong className="text-[var(--text0)]">Problem:</strong> RustScope profiles a single process. In
                microservices, you need to correlate profiler data with distributed traces.
              </p>
              <p className="text-sm text-[var(--text1)] leading-relaxed mb-4">
                <strong className="text-[var(--text0)]">Goal:</strong> Bridge RustScope output with OpenTelemetry so
                performance data is visible in the same context as traces.
              </p>

              <h3 className="text-sm font-semibold text-[var(--text0)] mb-2 uppercase tracking-wide">
                DFD — OTel Integration Flow
              </h3>
              <MermaidChart chart={`
sequenceDiagram
    participant App as Rust App
    participant RS as RustScope
    participant OTEL as OpenTelemetry SDK
    participant Coll as OTEL Collector
    participant UI as Jaeger/Tempo
    App->>OTEL: Start span "process_order"
    App->>RS: #[profile] fn process_order()
    RS->>RS: Record timing, memory, locks
    RS->>OTEL: Set attribute rustscope.profile_id
    App->>OTEL: End span
    OTEL->>Coll: Export span (with profile_id)
    RS->>Coll: Export ProfileSession as OTLP
    Coll->>UI: Trace + flame graph + hotspots
              `} />

              <h3 className="text-sm font-semibold text-[var(--text0)] mb-2 mt-4 uppercase tracking-wide">
                Span Attributes
              </h3>
              <pre className="bg-[var(--bg2)] border border-[var(--border)] rounded p-3 overflow-x-auto text-xs text-[var(--text1)] mb-4">
{`// Injected by #[profile] macro:
span.set_attribute(Attribute::new("rustscope.profile_id", profile_id));
span.set_attribute(Attribute::new("rustscope.function", function_name));`}
              </pre>

              <h3 className="text-sm font-semibold text-[var(--text0)] mb-2 uppercase tracking-wide">
                CLI Flags
              </h3>
              <pre className="bg-[var(--bg2)] border border-[var(--border)] rounded p-3 overflow-x-auto text-xs text-[var(--text1)] mb-4">
{`# Export to local OTEL collector
rustscope --pid 12345 --otel --otel-endpoint http://localhost:4317

# Continuous + OTEL stream
rustscope --continuous --otel --otel-period-sec 60`}
              </pre>

              <p className="text-sm text-[var(--text1)] leading-relaxed">
                New <code className="text-[var(--accent)]">TraceTab.tsx</code> in the visualizer — fetches traces
                from Jaeger API and renders inline flame graphs for spans that have
                <code className="text-[var(--accent)]"> rustscope.profile_id</code>.
              </p>
            </section>

            {/* ─── 6. EXPORT INTEROP ─── */}
            <section className="mb-10">
              <h2 className="text-lg font-semibold text-[var(--text0)] mb-3 border-b border-[var(--border)] pb-2">
                6. Export Interoperability
              </h2>
              <p className="text-sm text-[var(--text1)] leading-relaxed mb-2">
                <strong className="text-[var(--text0)]">Problem:</strong> RustScope exports to pprof, Chrome Tracing,
                SpeedScope, and collapsed stacks — but round-trip fidelity is untested. Metadata (crate names,
                module paths, lock data) is lost.
              </p>
              <p className="text-sm text-[var(--text1)] leading-relaxed mb-4">
                <strong className="text-[var(--text0)]">Goal:</strong> <strong className="text-[var(--accent)]">100% round-trip fidelity</strong> for
                all export formats.
              </p>

              <h3 className="text-sm font-semibold text-[var(--text0)] mb-2 uppercase tracking-wide">
                Current State: What&apos;s Lost
              </h3>
              <div className="overflow-x-auto mb-4">
                <table className="w-full border-collapse border border-[var(--border)] text-xs">
                  <thead>
                    <tr>
                      <th className="border border-[var(--border)] bg-[var(--bg2)] px-3 py-2 text-left font-medium text-[var(--text0)]">Field</th>
                      <th className="border border-[var(--border)] bg-[var(--bg2)] px-3 py-2 text-left font-medium text-[var(--text0)]">pprof</th>
                      <th className="border border-[var(--border)] bg-[var(--bg2)] px-3 py-2 text-left font-medium text-[var(--text0)]">Chrome</th>
                      <th className="border border-[var(--border)] bg-[var(--bg2)] px-3 py-2 text-left font-medium text-[var(--text0)]">SpeedScope</th>
                      <th className="border border-[var(--border)] bg-[var(--bg2)] px-3 py-2 text-left font-medium text-[var(--text0)]">Collapsed</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr><td className="border border-[var(--border)] px-3 py-2 text-[var(--text1)]"><code>crate_name</code></td><td className="border border-[var(--border)] px-3 py-2"><span className="text-[var(--hot)]">✗</span></td><td className="border border-[var(--border)] px-3 py-2"><span className="text-[var(--hot)]">✗</span></td><td className="border border-[var(--border)] px-3 py-2"><span className="text-[var(--hot)]">✗</span></td><td className="border border-[var(--border)] px-3 py-2"><span className="text-[var(--hot)]">✗</span></td></tr>
                    <tr><td className="border border-[var(--border)] px-3 py-2 text-[var(--text1)]"><code>module_path</code></td><td className="border border-[var(--border)] px-3 py-2"><span className="text-[var(--hot)]">✗</span></td><td className="border border-[var(--border)] px-3 py-2"><span className="text-[var(--hot)]">✗</span></td><td className="border border-[var(--border)] px-3 py-2"><span className="text-[var(--hot)]">✗</span></td><td className="border border-[var(--border)] px-3 py-2"><span className="text-[var(--hot)]">✗</span></td></tr>
                    <tr><td className="border border-[var(--border)] px-3 py-2 text-[var(--text1)]"><code>locks</code></td><td className="border border-[var(--border)] px-3 py-2"><span className="text-[var(--hot)]">✗</span></td><td className="border border-[var(--border)] px-3 py-2"><span className="text-[var(--hot)]">✗</span></td><td className="border border-[var(--border)] px-3 py-2"><span className="text-[var(--hot)]">✗</span></td><td className="border border-[var(--border)] px-3 py-2 text-[var(--text2)]">N/A</td></tr>
                    <tr><td className="border border-[var(--border)] px-3 py-2 text-[var(--text1)]"><code>timeline_events</code></td><td className="border border-[var(--border)] px-3 py-2"><span className="text-[var(--hot)]">✗</span></td><td className="border border-[var(--border)] px-3 py-2"><span className="text-[var(--ok)]">✓</span></td><td className="border border-[var(--border)] px-3 py-2"><span className="text-[var(--hot)]">✗</span></td><td className="border border-[var(--border)] px-3 py-2"><span className="text-[var(--hot)]">✗</span></td></tr>
                    <tr><td className="border border-[var(--border)] px-3 py-2 text-[var(--text1)]"><code>crate_rollups</code></td><td className="border border-[var(--border)] px-3 py-2"><span className="text-[var(--hot)]">✗</span></td><td className="border border-[var(--border)] px-3 py-2"><span className="text-[var(--hot)]">✗</span></td><td className="border border-[var(--border)] px-3 py-2"><span className="text-[var(--hot)]">✗</span></td><td className="border border-[var(--border)] px-3 py-2 text-[var(--text2)]">N/A</td></tr>
                  </tbody>
                </table>
              </div>

              <h3 className="text-sm font-semibold text-[var(--text0)] mb-2 uppercase tracking-wide">
                Target: Metadata Preservation
              </h3>
              <pre className="bg-[var(--bg2)] border border-[var(--border)] rounded p-3 overflow-x-auto text-xs text-[var(--text1)] mb-4">
{`// pprof: use labels
Label { key: "crate", str: func.crate_name }

// Chrome Tracing: use args
Event { args: json!({"crate": func.crate_name, "module": func.module_path}) }

// SpeedScope: use "other" metadata map
profile.other.insert("rustscope", json!({ "crate_rollups": ... }));

// Collapsed stacks: embed in name
"rustscope[my-crate][handlers]::process_order 150000000"`}
              </pre>

              <h3 className="text-sm font-semibold text-[var(--text0)] mb-2 uppercase tracking-wide">
                Round-Trip Test Suite
              </h3>
              <pre className="bg-[var(--bg2)] border border-[var(--border)] rounded p-3 overflow-x-auto text-xs text-[var(--text1)] mb-4">
{`#[test]
fn pprof_roundtrip_fidelity() {
    let session = load_fixture("complex_session.json");
    let pprof_bytes = export_pprof(&session).unwrap();
    let imported = import_pprof(&pprof_bytes).unwrap();
    assert_eq!(session.functions.len(), imported.functions.len());
    assert_eq!(session.crate_rollups.len(), imported.crate_rollups.len());
}`}
              </pre>

              <h3 className="text-sm font-semibold text-[var(--text0)] mb-2 uppercase tracking-wide">
                Import Support (New)
              </h3>
              <pre className="bg-[var(--bg2)] border border-[var(--border)] rounded p-3 overflow-x-auto text-xs text-[var(--text1)]">
{`rustscope --import-pprof session.pb.gz --export-json rustscope-format.json`}
              </pre>
            </section>

            {/* ─── 7. ROADMAP ─── */}
            <section className="mb-10">
              <h2 className="text-lg font-semibold text-[var(--text0)] mb-3 border-b border-[var(--border)] pb-2">
                7. v1.0 Roadmap &amp; Execution Phases
              </h2>

              <MermaidChart chart={`
graph TB
    subgraph P1["Phase 1 · Foundation · Months 1-2"]
        S[Schema v1.0 Freeze]
        T[Timeline Correlation Engine]
        L[Linux CPU Collection Fix]
    end
    subgraph P2["Phase 2 · Reliability · Months 3-4"]
        H[Hotspot Capture Overhaul]
        C[Continuous Profiling Ring Buffer]
        A[Process Attach Stability]
    end
    subgraph P3["Phase 3 · Integration · Months 5-6"]
        O[OpenTelemetry Distributed Tracing]
        CI[CI/CD Templates · GitHub + GitLab]
        E[Export Interoperability Hardening]
    end
    subgraph P4["Phase 4 · Intelligence · Months 7-8"]
        AI[AI-Assisted Performance Analysis]
        D[Documentation & Video Guides]
    end
    P1 --> P2
    P2 --> P3
    P3 --> P4
              `} />

              <h3 className="text-sm font-semibold text-[var(--text0)] mb-2 mt-4 uppercase tracking-wide">
                Definition of Done (v1.0)
              </h3>

              <div className="space-y-1 mb-4">
                {[
                  "Time-correlated session analysis — click a spike → see dominating function",
                  "Hotspot capture >90% symbolization on macOS + Linux",
                  "Continuous profiling — ring buffer, signal-controlled, <1% overhead",
                  "CI/CD regression gating — GitHub Actions + GitLab CI, PR comments",
                  "Schema v1.0 frozen — documented, versioned, backward-compatible",
                  "OTel distributed tracing — profile_id in spans, Jaeger/Tempo integration",
                  "Export interop — 100% round-trip for pprof/Chrome/SpeedScope",
                  "AI-assisted analysis — pattern recognition for common Rust anti-patterns",
                ].map((item, i) => (
                  <div key={i} className="flex items-start gap-2 text-sm text-[var(--text1)]">
                    <span className="text-[var(--text2)] mt-0.5 shrink-0">☐</span>
                    <span>{item}</span>
                  </div>
                ))}
              </div>

              <h3 className="text-sm font-semibold text-[var(--text0)] mb-2 uppercase tracking-wide">
                Success Metrics
              </h3>
              <div className="overflow-x-auto">
                <table className="w-full border-collapse border border-[var(--border)] text-xs">
                  <thead>
                    <tr>
                      <th className="border border-[var(--border)] bg-[var(--bg2)] px-3 py-2 text-left font-medium text-[var(--text0)]">Metric</th>
                      <th className="border border-[var(--border)] bg-[var(--bg2)] px-3 py-2 text-left font-medium text-[var(--text0)]">Target</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr><td className="border border-[var(--border)] px-3 py-2 text-[var(--text1)]">Hotspot capture reliability</td><td className="border border-[var(--border)] px-3 py-2 text-[var(--accent)]">&gt;90% symbolized</td></tr>
                    <tr><td className="border border-[var(--border)] px-3 py-2 text-[var(--text1)]">Timeline correlation latency</td><td className="border border-[var(--border)] px-3 py-2 text-[var(--accent)]">&lt;100ms</td></tr>
                    <tr><td className="border border-[var(--border)] px-3 py-2 text-[var(--text1)]">CI false positive rate</td><td className="border border-[var(--border)] px-3 py-2 text-[var(--accent)]">&lt;5%</td></tr>
                    <tr><td className="border border-[var(--border)] px-3 py-2 text-[var(--text1)]">Export round-trip pass rate</td><td className="border border-[var(--border)] px-3 py-2 text-[var(--accent)]">100%</td></tr>
                    <tr><td className="border border-[var(--border)] px-3 py-2 text-[var(--text1)]">GitHub stars</td><td className="border border-[var(--border)] px-3 py-2 text-[var(--accent)]">500+</td></tr>
                    <tr><td className="border border-[var(--border)] px-3 py-2 text-[var(--text1)]">Crate downloads</td><td className="border border-[var(--border)] px-3 py-2 text-[var(--accent)]">5,000+/month</td></tr>
                  </tbody>
                </table>
              </div>
            </section>

            {/* ─── FOOTER ─── */}
            <section className="border-t border-[var(--border)] pt-6">
              <h2 className="text-lg font-semibold text-[var(--text0)] mb-3">
                Get Involved
              </h2>
              <div className="space-y-2 text-sm text-[var(--text1)]">
                <p>
                  <strong className="text-[var(--accent)]">GitHub:</strong>{' '}
                  <a href="https://github.com/anurag/rustscope" target="_blank" rel="noopener noreferrer" className="text-[var(--accent)] hover:underline">
                    github.com/anurag/rustscope
                  </a>
                </p>
                <p>
                  <strong className="text-[var(--accent)]">Issues:</strong> Feature requests, bug reports, questions
                </p>
                <p>
                  <strong className="text-[var(--accent)]">PRs:</strong> See CONTRIBUTING.md — conventional commits, tests required
                </p>
                <p>
                  <strong className="text-[var(--accent)]">Discussions:</strong> Join the conversation on GitHub Discussions
                </p>
              </div>
              <p className="text-xs text-[var(--text2)] mt-4 italic">
                This newsletter is published as part of the Superteam Solana Agentic Engineering Grant.
                Follow along for monthly updates.
              </p>
            </section>

            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
