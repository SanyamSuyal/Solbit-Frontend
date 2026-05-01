"use client";

const plans = [
  {
    name: "Hobby",
    price: "Free",
    period: "",
    description: "For personal projects and exploration.",
    features: [
      "10 section generations / month",
      "2 reference URLs per session",
      "Basic instruction layer",
      "React + Tailwind output",
      "Community support",
    ],
    cta: "Get started",
    highlight: false,
  },
  {
    name: "Pro",
    price: "$29",
    period: "/ month",
    description: "For serious builders shipping fast.",
    features: [
      "Unlimited generations",
      "Unlimited reference URLs",
      "Advanced instruction layer",
      "Multiple style presets",
      "Design consistency across sections",
      "Priority support",
    ],
    cta: "Get early access",
    highlight: true,
  },
  {
    name: "Team",
    price: "$79",
    period: "/ month",
    description: "For teams building shared design systems.",
    features: [
      "Everything in Pro",
      "Up to 5 team members",
      "Shared instruction library",
      "Version history",
      "Slack integration",
      "Dedicated support",
    ],
    cta: "Get early access",
    highlight: false,
  },
];

export default function Pricing() {
  return (
    <section
      id="pricing"
      className="relative py-28 px-6"
    >
      <div
        className="absolute top-0 left-0 right-0 h-px"
        style={{ background: "var(--border)" }}
      />

      <div className="max-w-6xl mx-auto">
        <div className="flex items-center justify-center mb-4">
          <span
            className="text-xs font-medium tracking-widest uppercase"
            style={{ color: "var(--accent)" }}
          >
            Pricing
          </span>
        </div>

        <h2
          className="text-center font-semibold tracking-tight mb-4 text-balance"
          style={{
            fontSize: "clamp(1.75rem, 4vw, 2.5rem)",
            color: "var(--text-primary)",
          }}
        >
          Simple, transparent pricing
        </h2>

        <p
          className="text-center max-w-md mx-auto mb-16 leading-relaxed"
          style={{ color: "var(--text-secondary)", fontSize: "1rem" }}
        >
          Start free. Scale when you need to. No surprise bills.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {plans.map((plan) => (
            <PlanCard key={plan.name} plan={plan} />
          ))}
        </div>
      </div>
    </section>
  );
}

function PlanCard({
  plan,
}: {
  plan: (typeof plans)[number];
}) {
  return (
    <div
      className="relative flex flex-col p-7 rounded-2xl border transition-all duration-200"
      style={{
        background: plan.highlight ? "var(--surface)" : "var(--background)",
        borderColor: plan.highlight ? "var(--accent)" : "var(--border)",
        boxShadow: plan.highlight
          ? "0 0 40px rgba(124,106,247,0.15)"
          : "none",
      }}
    >
      {plan.highlight && (
        <div
          className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full text-[10px] font-semibold tracking-wide uppercase"
          style={{
            background: "var(--accent)",
            color: "#ffffff",
          }}
        >
          Most popular
        </div>
      )}

      <div className="mb-6">
        <p
          className="text-xs font-semibold tracking-wider uppercase mb-3"
          style={{ color: "var(--accent)" }}
        >
          {plan.name}
        </p>
        <div className="flex items-baseline gap-1 mb-2">
          <span
            className="font-semibold"
            style={{
              fontSize: "2rem",
              color: "var(--text-primary)",
              letterSpacing: "-0.02em",
            }}
          >
            {plan.price}
          </span>
          {plan.period && (
            <span
              className="text-sm"
              style={{ color: "var(--text-muted)" }}
            >
              {plan.period}
            </span>
          )}
        </div>
        <p
          className="text-sm"
          style={{ color: "var(--text-secondary)" }}
        >
          {plan.description}
        </p>
      </div>

      <ul className="flex flex-col gap-3 flex-1 mb-8">
        {plan.features.map((f) => (
          <li key={f} className="flex items-start gap-2.5 text-sm">
            <svg
              className="flex-shrink-0 mt-0.5"
              width="14"
              height="14"
              viewBox="0 0 14 14"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M2.5 7l3 3 6-6"
                stroke="var(--accent)"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <span style={{ color: "var(--text-secondary)" }}>{f}</span>
          </li>
        ))}
      </ul>

      <a
        href="#waitlist"
        className="block w-full text-center py-2.5 rounded-xl text-sm font-medium transition-all duration-150 border"
        style={
          plan.highlight
            ? {
                background: "var(--accent)",
                borderColor: "var(--accent)",
                color: "#ffffff",
              }
            : {
                background: "transparent",
                borderColor: "var(--border-2)",
                color: "var(--text-secondary)",
              }
        }
        onMouseEnter={(e) => {
          const el = e.currentTarget as HTMLElement;
          if (plan.highlight) {
            el.style.background = "var(--accent-2)";
          } else {
            el.style.color = "var(--text-primary)";
            el.style.borderColor = "var(--accent)";
          }
        }}
        onMouseLeave={(e) => {
          const el = e.currentTarget as HTMLElement;
          if (plan.highlight) {
            el.style.background = "var(--accent)";
          } else {
            el.style.color = "var(--text-secondary)";
            el.style.borderColor = "var(--border-2)";
          }
        }}
      >
        {plan.cta}
      </a>
    </div>
  );
}
