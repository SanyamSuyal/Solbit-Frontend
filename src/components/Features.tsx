"use client";

const features = [
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
        <path
          d="M4 10h12M10 4l6 6-6 6"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
    title: "Instruction layer",
    description:
      "Define your design rules once. Solbit follows them across every section it generates — typography, spacing, tone, everything.",
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
        <rect
          x="2"
          y="2"
          width="7"
          height="7"
          rx="1.5"
          stroke="currentColor"
          strokeWidth="1.5"
        />
        <rect
          x="11"
          y="2"
          width="7"
          height="7"
          rx="1.5"
          stroke="currentColor"
          strokeWidth="1.5"
        />
        <rect
          x="2"
          y="11"
          width="7"
          height="7"
          rx="1.5"
          stroke="currentColor"
          strokeWidth="1.5"
        />
        <rect
          x="11"
          y="11"
          width="7"
          height="7"
          rx="1.5"
          stroke="currentColor"
          strokeWidth="1.5"
        />
      </svg>
    ),
    title: "Section-based generation",
    description:
      "Generate isolated, reusable UI sections — hero, features, pricing, CTA — each independently crafted and instantly composable.",
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
        <path
          d="M3 10C3 6.13 6.13 3 10 3s7 3.13 7 7-3.13 7-7 7-7-3.13-7-7Z"
          stroke="currentColor"
          strokeWidth="1.5"
        />
        <path
          d="M10 7v3l2 2"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
      </svg>
    ),
    title: "Reference injection",
    description:
      "Drop in URLs of sites you admire. Solbit extracts design patterns and visual language, then applies them — not copies them.",
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
        <path
          d="M6 8l-3 2 3 2M14 8l3 2-3 2M11 6l-2 8"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
    title: "Clean code output",
    description:
      "Every generated section ships as production-ready React + Tailwind CSS. No lorem ipsum, no placeholder noise — just real, usable code.",
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
        <path
          d="M5 10h10M5 14h6M5 6h10"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
      </svg>
    ),
    title: "Design consistency",
    description:
      "One design system across all sections. Solbit tracks and enforces visual coherence so your pages look hand-crafted, not assembled.",
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
        <path
          d="M10 2l2.4 4.8L18 7.6l-4 3.9 1 5.5L10 14.5 5 17l1-5.5L2 7.6l5.6-.8L10 2Z"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
      </svg>
    ),
    title: "Taste-aware AI",
    description:
      "Solbit doesn't just follow prompts — it understands aesthetic intent. Tell it what you hate and it won't do it, ever.",
  },
];

export default function Features() {
  return (
    <section id="features" className="relative py-28 px-6">
      <div className="max-w-6xl mx-auto">
        {/* Section label */}
        <div className="flex items-center justify-center mb-4">
          <span
            className="text-xs font-medium tracking-widest uppercase"
            style={{ color: "var(--accent)" }}
          >
            Features
          </span>
        </div>

        <h2
          className="text-center font-semibold tracking-tight mb-4 text-balance"
          style={{
            fontSize: "clamp(1.75rem, 4vw, 2.5rem)",
            color: "var(--text-primary)",
          }}
        >
          Everything you need to ship great UI
        </h2>

        <p
          className="text-center max-w-lg mx-auto mb-16 leading-relaxed"
          style={{ color: "var(--text-secondary)", fontSize: "1rem" }}
        >
          A focused toolkit that gives you control over every pixel without
          writing a single prompt twice.
        </p>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px"
          style={{ background: "var(--border)" }}
        >
          {features.map((f, i) => (
            <FeatureCard key={i} {...f} />
          ))}
        </div>
      </div>
    </section>
  );
}

function FeatureCard({
  icon,
  title,
  description,
}: {
  icon: React.ReactNode;
  title: string;
  description: string;
}) {
  return (
    <div
      className="group p-8 transition-colors duration-200"
      style={{ background: "var(--background)" }}
      onMouseEnter={(e) =>
        ((e.currentTarget as HTMLElement).style.background = "var(--surface)")
      }
      onMouseLeave={(e) =>
        ((e.currentTarget as HTMLElement).style.background = "var(--background)")
      }
    >
      <div
        className="w-10 h-10 rounded-lg flex items-center justify-center mb-5"
        style={{
          background: "var(--surface-2)",
          color: "var(--accent)",
          border: "1px solid var(--border-2)",
        }}
      >
        {icon}
      </div>
      <h3
        className="text-sm font-semibold mb-2"
        style={{ color: "var(--text-primary)" }}
      >
        {title}
      </h3>
      <p
        className="text-sm leading-relaxed"
        style={{ color: "var(--text-secondary)" }}
      >
        {description}
      </p>
    </div>
  );
}
