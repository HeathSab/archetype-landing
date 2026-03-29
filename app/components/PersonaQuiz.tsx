"use client";

import { useState } from "react";
import WaitlistForm from "./WaitlistForm";

const questions = [
  {
    id: "horizon",
    text: "What's your investment time horizon?",
    options: [
      { label: "5–10+ years", value: "long", personas: ["buffett"] },
      { label: "3–5 years", value: "medium", personas: ["lynch"] },
      { label: "All seasons — I hedge", value: "all-weather", personas: ["dalio"] },
    ],
  },
  {
    id: "focus",
    text: "What do you care most about in a stock?",
    options: [
      { label: "Rock-solid competitive moats", value: "moats", personas: ["buffett"] },
      { label: "Fast-growing earnings", value: "growth", personas: ["lynch"] },
      { label: "Balanced risk across asset classes", value: "balance", personas: ["dalio"] },
    ],
  },
  {
    id: "volatility",
    text: "How do you feel about market downturns?",
    options: [
      { label: "Buy more — it's a sale", value: "buy-dip", personas: ["buffett"] },
      { label: "Research and stay the course", value: "stay-course", personas: ["lynch"] },
      { label: "I want protection built in", value: "protect", personas: ["dalio"] },
    ],
  },
  {
    id: "style",
    text: "What's your research style?",
    options: [
      { label: "Annual reports and financials", value: "fundamentals", personas: ["buffett"] },
      { label: "Talking to companies and users", value: "scuttlebutt", personas: ["lynch"] },
      { label: "Macro trends and correlations", value: "macro", personas: ["dalio"] },
    ],
  },
];

const personaInfo: Record<string, { name: string; title: string; tagline: string; color: string; border: string; emoji: string }> = {
  buffett: {
    name: "Warren Buffett",
    title: "The Value Investor",
    tagline: "You believe in buying great businesses at fair prices and holding forever. Patience is your edge.",
    color: "rgba(22,90,50,0.18)",
    border: "rgba(22,90,50,0.6)",
    emoji: "🏦",
  },
  lynch: {
    name: "Peter Lynch",
    title: "The Growth Hunter",
    tagline: "You invest in what you know, spot growth before Wall Street does, and trust your homework.",
    color: "rgba(22,50,110,0.18)",
    border: "rgba(22,50,110,0.6)",
    emoji: "🔍",
  },
  dalio: {
    name: "Ray Dalio",
    title: "The All-Weather Strategist",
    tagline: "You think in systems, balance risk across all conditions, and let the macro picture guide you.",
    color: "rgba(80,22,130,0.18)",
    border: "rgba(80,22,130,0.6)",
    emoji: "⚖️",
  },
};

function determinePersona(answers: string[]): string {
  const scores: Record<string, number> = { buffett: 0, lynch: 0, dalio: 0 };
  answers.forEach((answer) => {
    questions.forEach((q) => {
      const option = q.options.find((o) => o.value === answer);
      if (option) option.personas.forEach((p) => scores[p]++);
    });
  });
  return Object.entries(scores).sort((a, b) => b[1] - a[1])[0][0];
}

export default function PersonaQuiz() {
  const [step, setStep] = useState<"start" | number | "result">("start");
  const [answers, setAnswers] = useState<string[]>([]);
  const [result, setResult] = useState<string | null>(null);

  function handleStart() {
    setStep(0);
    setAnswers([]);
    setResult(null);
  }

  function handleAnswer(value: string) {
    const newAnswers = [...answers, value];
    setAnswers(newAnswers);

    if (typeof step === "number" && step < questions.length - 1) {
      setStep(step + 1);
    } else {
      const persona = determinePersona(newAnswers);
      setResult(persona);
      setStep("result");
    }
  }

  if (step === "start") {
    return (
      <div className="text-center">
        <p className="mb-6" style={{ color: "var(--text-muted)" }}>
          Answer 4 quick questions to find your investing legend.
        </p>
        <button
          onClick={handleStart}
          className="gold-btn px-8 py-3 rounded-full text-sm font-bold transition-all"
        >
          Take the Quiz →
        </button>
      </div>
    );
  }

  if (step === "result" && result) {
    const info = personaInfo[result];
    return (
      <div className="max-w-lg mx-auto text-center">
        <div
          className="rounded-2xl border p-8 mb-8"
          style={{ background: info.color, borderColor: info.border }}
        >
          <div className="text-5xl mb-3">{info.emoji}</div>
          <p className="text-sm font-semibold uppercase tracking-widest mb-1" style={{ color: "var(--text-muted)" }}>
            Your legend is
          </p>
          <h3 className="text-3xl font-bold mb-1">{info.name}</h3>
          <p className="text-base font-medium mb-4" style={{ color: "var(--gold-light)" }}>
            {info.title}
          </p>
          <p style={{ color: "var(--text-muted)" }} className="text-sm leading-relaxed">
            {info.tagline}
          </p>
        </div>

        <p className="text-lg font-semibold mb-1">
          Get early access as a{" "}
          <span style={{ color: "var(--gold-light)" }}>{info.name.split(" ")[0]}</span> investor
        </p>
        <p className="text-sm mb-6" style={{ color: "var(--text-muted)" }}>
          {"We'll send you a personalized first analysis the day we launch."}
        </p>
        <WaitlistForm persona={result} variant="quiz" />

        <button
          onClick={handleStart}
          className="mt-4 text-xs transition-colors"
          style={{ color: "var(--text-muted)" }}
        >
          Retake quiz
        </button>
      </div>
    );
  }

  const currentQ = questions[step as number];
  const progress = ((step as number) / questions.length) * 100;

  return (
    <div className="max-w-lg mx-auto">
      <div className="mb-6">
        <div className="flex justify-between text-xs mb-2" style={{ color: "var(--text-muted)" }}>
          <span>Question {(step as number) + 1} of {questions.length}</span>
          <span>{Math.round(progress)}% complete</span>
        </div>
        <div className="h-1 rounded-full" style={{ background: "var(--border)" }}>
          <div
            className="h-1 rounded-full transition-all"
            style={{ width: `${progress}%`, background: "var(--gold)" }}
          />
        </div>
      </div>

      <h3 className="text-xl font-semibold mb-6 text-center">{currentQ.text}</h3>

      <div className="flex flex-col gap-3">
        {currentQ.options.map((opt) => (
          <button
            key={opt.value}
            onClick={() => handleAnswer(opt.value)}
            className="w-full text-left px-5 py-4 rounded-xl border text-sm font-medium transition-all"
            style={{
              background: "var(--surface-2)",
              borderColor: "var(--border)",
              color: "var(--text)",
            }}
            onMouseEnter={(e) => {
              (e.target as HTMLElement).style.borderColor = "var(--gold)";
              (e.target as HTMLElement).style.background = "rgba(201,168,76,0.08)";
            }}
            onMouseLeave={(e) => {
              (e.target as HTMLElement).style.borderColor = "var(--border)";
              (e.target as HTMLElement).style.background = "var(--surface-2)";
            }}
          >
            {opt.label}
          </button>
        ))}
      </div>
    </div>
  );
}
