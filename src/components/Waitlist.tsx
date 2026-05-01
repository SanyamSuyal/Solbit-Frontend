"use client";

import { useState } from "react";

export default function Waitlist() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "submitted">("idle");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!email.trim()) return;
    setStatus("submitted");
  }

  return (
    <section
      id="waitlist"
      className="relative py-28 px-6 overflow-hidden"
    >
      <div
        className="absolute top-0 left-0 right-0 h-px"
        style={{ background: "var(--border)" }}
      />

      {/* Glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 60% 50% at 50% 100%, rgba(124,106,247,0.1) 0%, transparent 70%)",
        }}
      />

      <div className="max-w-2xl mx-auto text-center relative z-10">
        <div className="flex items-center justify-center mb-4">
          <span
            className="text-xs font-medium tracking-widest uppercase"
            style={{ color: "var(--accent)" }}
          >
            Early access
          </span>
        </div>

        <h2
          className="font-semibold tracking-tight text-balance mb-4"
          style={{
            fontSize: "clamp(1.75rem, 4vw, 2.5rem)",
            color: "var(--text-primary)",
          }}
        >
          Join the waitlist.
          <br />
          <span style={{ color: "var(--text-secondary)" }}>
            Ship better UI sooner.
          </span>
        </h2>

        <p
          className="mb-10 leading-relaxed"
          style={{ color: "var(--text-secondary)", fontSize: "1rem" }}
        >
          We&apos;re onboarding early users who care about craft. Get first
          access, shape the product, and build with us.
        </p>

        {status === "submitted" ? (
          <div
            className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl border text-sm font-medium"
            style={{
              borderColor: "rgba(124,106,247,0.3)",
              background: "rgba(124,106,247,0.08)",
              color: "var(--accent)",
            }}
          >
            <svg
              width="16"
              height="16"
              viewBox="0 0 16 16"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M3 8l4 4 6-6"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            You&apos;re on the list — we&apos;ll be in touch.
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto"
          >
            <input
              type="email"
              required
              placeholder="your@email.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="flex-1 px-4 py-3 rounded-xl text-sm outline-none transition-all duration-150"
              style={{
                background: "var(--surface)",
                border: "1px solid var(--border-2)",
                color: "var(--text-primary)",
              }}
              onFocus={(e) =>
                ((e.currentTarget as HTMLElement).style.borderColor =
                  "var(--accent)")
              }
              onBlur={(e) =>
                ((e.currentTarget as HTMLElement).style.borderColor =
                  "var(--border-2)")
              }
            />
            <button
              type="submit"
              className="px-5 py-3 rounded-xl text-sm font-medium transition-all duration-150 flex-shrink-0"
              style={{
                background: "var(--accent)",
                color: "#ffffff",
              }}
              onMouseEnter={(e) =>
                ((e.currentTarget as HTMLElement).style.background =
                  "var(--accent-2)")
              }
              onMouseLeave={(e) =>
                ((e.currentTarget as HTMLElement).style.background =
                  "var(--accent)")
              }
            >
              Join waitlist
            </button>
          </form>
        )}

        <p
          className="mt-5 text-xs"
          style={{ color: "var(--text-muted)" }}
        >
          No spam. Unsubscribe at any time.
        </p>
      </div>
    </section>
  );
}
