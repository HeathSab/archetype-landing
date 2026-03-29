"use client";

import { useState } from "react";

interface WaitlistFormProps {
  persona?: string;
  variant?: "hero" | "footer" | "quiz";
}

export default function WaitlistForm({ persona, variant = "hero" }: WaitlistFormProps) {
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [selectedPersona, setSelectedPersona] = useState(persona || "");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");

  const personas = [
    { id: "buffett", label: "Buffett — Value" },
    { id: "lynch", label: "Lynch — Growth" },
    { id: "dalio", label: "Dalio — All-Weather" },
    { id: "mix", label: "Mix it up" },
  ];

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!email) return;

    setStatus("loading");
    setErrorMsg("");

    try {
      const res = await fetch("/api/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, name, persona: selectedPersona }),
      });

      if (res.ok) {
        setStatus("success");
        // Fire GA4 event if available
        if (typeof window !== "undefined" && (window as any).gtag) {
          (window as any).gtag("event", "waitlist_signup", {
            persona: selectedPersona,
            source: variant,
          });
        }
      } else {
        const data = await res.json().catch(() => ({}));
        setErrorMsg(data.error || "Something went wrong. Please try again.");
        setStatus("error");
      }
    } catch {
      setErrorMsg("Connection error. Please try again.");
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div className="text-center p-6 rounded-xl border" style={{ borderColor: "rgba(201,168,76,0.4)", background: "rgba(201,168,76,0.06)" }}>
        <div className="text-3xl mb-2">🎉</div>
        <p className="text-lg font-semibold" style={{ color: "#e8c56a" }}>
          {"You're on the list!"}
        </p>
        <p className="mt-1 text-sm" style={{ color: "var(--text-muted)" }}>
          {"We'll send you early access details to"} <span style={{ color: "var(--text)" }}>{email}</span>.
        </p>
        {selectedPersona && selectedPersona !== "mix" && (
          <p className="mt-2 text-sm" style={{ color: "var(--text-muted)" }}>
            {"You'll get your first"}{" "}
            <span style={{ color: "var(--gold-light)", textTransform: "capitalize" }}>
              {selectedPersona === "buffett" ? "Buffett" : selectedPersona === "lynch" ? "Lynch" : "Dalio"}
            </span>{" "}
            insight the day we launch.
          </p>
        )}
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="w-full">
      <div className={`flex flex-col gap-3 ${variant === "hero" ? "max-w-md mx-auto" : "w-full"}`}>
        {variant !== "hero" && (
          <input
            type="text"
            placeholder="Your name (optional)"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full px-4 py-3 rounded-lg text-sm outline-none transition-all"
            style={{
              background: "var(--surface-2)",
              border: "1px solid var(--border)",
              color: "var(--text)",
            }}
          />
        )}

        <div className={`flex ${variant === "hero" ? "flex-col sm:flex-row" : "flex-col"} gap-2`}>
          <input
            type="email"
            placeholder="Your email address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="flex-1 px-4 py-3 rounded-lg text-sm outline-none transition-all"
            style={{
              background: "var(--surface-2)",
              border: "1px solid var(--border)",
              color: "var(--text)",
            }}
          />
          <button
            type="submit"
            disabled={status === "loading"}
            className="gold-btn px-6 py-3 rounded-lg text-sm font-bold whitespace-nowrap transition-all disabled:opacity-60"
          >
            {status === "loading" ? "Joining…" : variant === "hero" ? "Get Early Access" : "Join the Waitlist"}
          </button>
        </div>

        {variant !== "hero" && (
          <div>
            <p className="text-xs mb-2" style={{ color: "var(--text-muted)" }}>
              I invest like:
            </p>
            <div className="flex flex-wrap gap-2">
              {personas.map((p) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => setSelectedPersona(p.id)}
                  className="px-3 py-1.5 rounded-full text-xs font-medium border transition-all"
                  style={{
                    borderColor: selectedPersona === p.id ? "var(--gold)" : "var(--border)",
                    background: selectedPersona === p.id ? "rgba(201,168,76,0.15)" : "transparent",
                    color: selectedPersona === p.id ? "var(--gold-light)" : "var(--text-muted)",
                  }}
                >
                  {p.label}
                </button>
              ))}
            </div>
          </div>
        )}

        {errorMsg && (
          <p className="text-xs text-red-400">{errorMsg}</p>
        )}

        <p className="text-xs text-center" style={{ color: "var(--text-muted)" }}>
          No spam. Unsubscribe anytime. Early access, first.
        </p>
      </div>
    </form>
  );
}
