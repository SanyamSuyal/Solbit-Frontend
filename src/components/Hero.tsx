"use client";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden bg-grid bg-radial-glow px-6 pt-24 pb-20">
      {/* Subtle top glow orb */}
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] rounded-full pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at center, rgba(124,106,247,0.18) 0%, transparent 70%)",
          filter: "blur(40px)",
        }}
      />

      {/* Badge */}
      <div
        className="mb-8 flex items-center gap-2 px-3.5 py-1.5 rounded-full border text-xs font-medium"
        style={{
          borderColor: "var(--border-2)",
          background: "var(--surface)",
          color: "var(--text-secondary)",
        }}
      >
        <span
          className="w-1.5 h-1.5 rounded-full animate-pulse"
          style={{ background: "var(--accent)" }}
        />
        Now in early access
      </div>

      {/* Heading */}
      <h1
        className="text-balance text-center font-semibold leading-[1.08] tracking-tight max-w-3xl"
        style={{
          fontSize: "clamp(2.4rem, 6vw, 4rem)",
          color: "var(--text-primary)",
        }}
      >
        Build frontend sections
        <br />
        <span style={{ color: "var(--accent)" }}>without the slop.</span>
      </h1>

      {/* Subheading */}
      <p
        className="mt-6 text-center max-w-xl leading-relaxed"
        style={{
          fontSize: "clamp(1rem, 2vw, 1.125rem)",
          color: "var(--text-secondary)",
        }}
      >
        Solbit is an AI-powered design engine that generates clean,
        production-ready UI sections — guided by your references, your rules,
        and your taste.
      </p>

      {/* CTAs */}
      <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
        <a
          href="#waitlist"
          className="px-6 py-3 rounded-xl text-sm font-medium transition-all duration-150 shadow-lg"
          style={{
            background: "var(--accent)",
            color: "#ffffff",
            boxShadow: "0 0 24px rgba(124,106,247,0.35)",
          }}
          onMouseEnter={(e) => {
            const el = e.currentTarget as HTMLElement;
            el.style.background = "var(--accent-2)";
            el.style.boxShadow = "0 0 32px rgba(124,106,247,0.5)";
          }}
          onMouseLeave={(e) => {
            const el = e.currentTarget as HTMLElement;
            el.style.background = "var(--accent)";
            el.style.boxShadow = "0 0 24px rgba(124,106,247,0.35)";
          }}
        >
          Get early access
        </a>
        <a
          href="#how-it-works"
          className="px-6 py-3 rounded-xl text-sm font-medium transition-all duration-150 border"
          style={{
            borderColor: "var(--border-2)",
            color: "var(--text-secondary)",
            background: "transparent",
          }}
          onMouseEnter={(e) => {
            const el = e.currentTarget as HTMLElement;
            el.style.color = "var(--text-primary)";
            el.style.borderColor = "var(--accent)";
          }}
          onMouseLeave={(e) => {
            const el = e.currentTarget as HTMLElement;
            el.style.color = "var(--text-secondary)";
            el.style.borderColor = "var(--border-2)";
          }}
        >
          See how it works →
        </a>
      </div>

      {/* Preview card */}
      <div className="mt-20 w-full max-w-4xl">
        <PreviewCard />
      </div>
    </section>
  );
}

function PreviewCard() {
  const lines = [
    { indent: 0, content: "section", type: "tag" },
    { indent: 1, content: 'type: "hero"', type: "prop" },
    { indent: 1, content: 'style: "minimal-dark"', type: "prop" },
    { indent: 1, content: "components:", type: "key" },
    { indent: 2, content: '- heading: "Ship better UI, faster"', type: "str" },
    { indent: 2, content: '  cta: { label: "Get started", variant: "accent" }', type: "str" },
    { indent: 1, content: "reference:", type: "key" },
    { indent: 2, content: '- url: "https://linear.app"', type: "str" },
    { indent: 2, content: '- url: "https://vercel.com"', type: "str" },
  ];

  const colors: Record<string, string> = {
    tag: "#7c6af7",
    prop: "#8b8b9a",
    key: "#a78bfa",
    str: "#6ee7b7",
  };

  return (
    <div
      className="rounded-2xl border overflow-hidden"
      style={{
        borderColor: "var(--border)",
        background: "var(--surface)",
        boxShadow: "0 32px 80px rgba(0,0,0,0.5), 0 0 0 1px rgba(124,106,247,0.08)",
      }}
    >
      {/* Window chrome */}
      <div
        className="flex items-center gap-2 px-4 py-3 border-b"
        style={{ borderColor: "var(--border)" }}
      >
        <span className="w-3 h-3 rounded-full" style={{ background: "var(--border-2)" }} />
        <span className="w-3 h-3 rounded-full" style={{ background: "var(--border-2)" }} />
        <span className="w-3 h-3 rounded-full" style={{ background: "var(--border-2)" }} />
        <span
          className="ml-4 text-xs font-mono"
          style={{ color: "var(--text-muted)" }}
        >
          solbit.config.yml
        </span>
      </div>

      {/* Code */}
      <div className="p-6 font-mono text-sm leading-7 overflow-x-auto">
        {lines.map((line, i) => (
          <div key={i} style={{ paddingLeft: `${line.indent * 20}px` }}>
            <span style={{ color: colors[line.type] }}>{line.content}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
