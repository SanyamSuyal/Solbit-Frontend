"use client";

const steps = [
  {
    number: "01",
    title: "Define your design rules",
    description:
      "Write a plain-English instruction file: your preferred typography, color palette, spacing system, and anything you want Solbit to never do. This becomes the foundation for every output.",
    tag: "Instructions",
  },
  {
    number: "02",
    title: "Inject your references",
    description:
      "Paste URLs of sites you admire. Solbit scrapes and analyzes their visual language — layouts, hierarchy, density — and adds that context to its generation pipeline.",
    tag: "References",
  },
  {
    number: "03",
    title: "Request a section",
    description:
      "Ask for exactly what you need: a pricing section, a features grid, a testimonials carousel. Be specific or be vague — Solbit fills the gaps with taste, not noise.",
    tag: "Generation",
  },
  {
    number: "04",
    title: "Receive clean code",
    description:
      "Get a production-ready React component with Tailwind CSS. Copy it into your project, tweak if needed, and ship. No cleanup, no placeholder text to remove.",
    tag: "Output",
  },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="relative py-28 px-6">
      {/* Faint horizontal rule */}
      <div
        className="absolute top-0 left-0 right-0 h-px"
        style={{ background: "var(--border)" }}
      />

      <div className="max-w-6xl mx-auto">
        {/* Label */}
        <div className="flex items-center justify-center mb-4">
          <span
            className="text-xs font-medium tracking-widest uppercase"
            style={{ color: "var(--accent)" }}
          >
            How it works
          </span>
        </div>

        <h2
          className="text-center font-semibold tracking-tight mb-4 text-balance"
          style={{
            fontSize: "clamp(1.75rem, 4vw, 2.5rem)",
            color: "var(--text-primary)",
          }}
        >
          Four steps from idea to component
        </h2>

        <p
          className="text-center max-w-lg mx-auto mb-20 leading-relaxed"
          style={{ color: "var(--text-secondary)", fontSize: "1rem" }}
        >
          A deliberate pipeline — not a chat interface. Solbit keeps you in
          control of the output at every stage.
        </p>

        {/* Steps */}
        <div className="relative">
          {/* Vertical line */}
          <div
            className="absolute left-[27px] top-10 bottom-10 w-px hidden md:block"
            style={{ background: "var(--border)" }}
          />

          <div className="flex flex-col gap-12">
            {steps.map((step, i) => (
              <Step key={i} {...step} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Step({
  number,
  title,
  description,
  tag,
}: {
  number: string;
  title: string;
  description: string;
  tag: string;
}) {
  return (
    <div className="flex gap-8 md:gap-12 items-start group">
      {/* Number */}
      <div
        className="flex-shrink-0 w-14 h-14 rounded-full flex items-center justify-center border font-mono text-xs font-semibold z-10 transition-all duration-200"
        style={{
          background: "var(--surface)",
          borderColor: "var(--border-2)",
          color: "var(--accent)",
        }}
      >
        {number}
      </div>

      {/* Content */}
      <div className="flex-1 pt-3 pb-2">
        <div className="flex items-center gap-3 mb-2">
          <h3
            className="text-base font-semibold"
            style={{ color: "var(--text-primary)" }}
          >
            {title}
          </h3>
          <span
            className="px-2 py-0.5 rounded text-[10px] font-medium tracking-wide uppercase"
            style={{
              background: "var(--accent-glow)",
              color: "var(--accent)",
              border: "1px solid rgba(124,106,247,0.2)",
            }}
          >
            {tag}
          </span>
        </div>
        <p
          className="text-sm leading-relaxed max-w-xl"
          style={{ color: "var(--text-secondary)" }}
        >
          {description}
        </p>
      </div>
    </div>
  );
}
