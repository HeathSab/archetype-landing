import WaitlistForm from "./components/WaitlistForm";
import PersonaQuiz from "./components/PersonaQuiz";

const personas = [
  {
    id: "buffett",
    name: "Warren Buffett",
    years: "1965 – present",
    returns: "~20% annualized",
    philosophy: "Buy wonderful companies at fair prices. Hold forever.",
    principles: ["Competitive moats", "Owner-operator alignment", "Margin of safety", "Long time horizons"],
    quote: "It's far better to buy a wonderful company at a fair price than a fair company at a wonderful price.",
    emoji: "🏦",
    cardClass: "card-buffett",
  },
  {
    id: "lynch",
    name: "Peter Lynch",
    years: "Magellan Fund 1977–1990",
    returns: "29.2% annualized",
    philosophy: "Invest in what you know. Find 10-baggers before Wall Street does.",
    principles: ["Invest in the familiar", "Earnings growth focus", "Do your own research", "PEG ratio discipline"],
    quote: "The person that turns over the most rocks wins the game.",
    emoji: "🔍",
    cardClass: "card-lynch",
  },
  {
    id: "dalio",
    name: "Ray Dalio",
    years: "Bridgewater 1985 – present",
    returns: "~12% annualized (Pure Alpha)",
    philosophy: "Balance risk across all economic environments.",
    principles: ["Macro-driven allocation", "Risk parity", "Radical transparency", "Diversification across uncorrelated assets"],
    quote: "Diversifying well is the most important thing you need to do in order to invest well.",
    emoji: "⚖️",
    cardClass: "card-dalio",
  },
];

const howItWorks = [
  {
    step: "01",
    title: "Choose Your Legend",
    desc: "Pick the investment philosophy that resonates with you — Buffett's value discipline, Lynch's growth intuition, or Dalio's macro strategy. Or discover yours with our quiz.",
  },
  {
    step: "02",
    title: "Analyze Any Stock",
    desc: "Enter any ticker. Archetype's AI reads the financials, filings, and news — then filters the analysis through your legend's exact investment framework.",
  },
  {
    step: "03",
    title: "Invest with Conviction",
    desc: "Get buy/hold/pass recommendations grounded in how your chosen legend would actually think about the stock. No generic advice. Real philosophy.",
  },
];

const stats = [
  { number: "88%", label: "of Millennial investors use AI tools" },
  { number: "3", label: "legendary investment philosophies at launch" },
  { number: "$0", label: "to start — free tier forever" },
  { number: "10k+", label: "stocks in our analysis database" },
];

export default function Home() {
  return (
    <div className="min-h-screen" style={{ background: "var(--bg)" }}>

      {/* Nav */}
      <nav className="sticky top-0 z-50 border-b" style={{ background: "rgba(9,9,15,0.92)", backdropFilter: "blur(12px)", borderColor: "var(--border)" }}>
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <span className="text-xl font-bold tracking-tight gold-text">Archetype</span>
          <a
            href="#waitlist"
            className="gold-btn px-5 py-2 rounded-full text-sm font-bold transition-all"
          >
            Join Waitlist
          </a>
        </div>
      </nav>

      {/* Hero */}
      <section className="hero-glow pt-24 pb-20 px-4 sm:px-6 text-center">
        <div className="max-w-4xl mx-auto">
          <div
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-semibold mb-8 fade-up"
            style={{ background: "rgba(201,168,76,0.12)", border: "1px solid rgba(201,168,76,0.3)", color: "var(--gold-light)" }}
          >
            <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse inline-block" />
            Early access now open — join the waitlist
          </div>

          <h1 className="text-5xl sm:text-7xl font-extrabold tracking-tight mb-6 leading-none fade-up delay-1">
            Invest like{" "}
            <span className="gold-text">the legends.</span>
          </h1>

          <p className="text-lg sm:text-xl mb-10 max-w-2xl mx-auto leading-relaxed fade-up delay-2" style={{ color: "var(--text-muted)" }}>
            Choose your investment philosophy. Get AI-powered stock analysis through the lens of Buffett, Lynch, or Dalio — not generic robo-advice.
          </p>

          <div className="fade-up delay-3">
            <WaitlistForm variant="hero" />
          </div>

          {/* Mini persona preview */}
          <div className="mt-16 grid grid-cols-3 gap-3 sm:gap-4 max-w-lg mx-auto fade-up delay-4">
            {personas.map((p) => (
              <div
                key={p.id}
                className={`${p.cardClass} border rounded-xl p-3 text-center transition-all`}
              >
                <div className="text-2xl mb-1">{p.emoji}</div>
                <p className="text-xs font-semibold" style={{ color: "var(--text)" }}>
                  {p.name.split(" ")[0]} {p.name.split(" ")[1]}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-12 border-y" style={{ borderColor: "var(--border)" }}>
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 text-center">
            {stats.map((stat) => (
              <div key={stat.number}>
                <p className="text-3xl sm:text-4xl font-extrabold gold-text">{stat.number}</p>
                <p className="text-xs mt-1" style={{ color: "var(--text-muted)" }}>{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Personas */}
      <section id="personas" className="py-24 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-14">
            <p className="text-sm font-semibold uppercase tracking-widest mb-3" style={{ color: "var(--gold)" }}>
              The Legends
            </p>
            <h2 className="text-4xl sm:text-5xl font-extrabold tracking-tight mb-4">
              Three philosophies. Infinite insight.
            </h2>
            <p className="text-lg max-w-2xl mx-auto" style={{ color: "var(--text-muted)" }}>
              Each legend built wealth with a distinct, repeatable philosophy. Archetype lets you apply theirs to any stock, in seconds.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {personas.map((p) => (
              <div
                key={p.id}
                className={`${p.cardClass} border rounded-2xl p-6 transition-all hover:scale-[1.02]`}
                style={{ transition: "transform 0.2s ease, border-color 0.2s ease" }}
              >
                <div className="flex items-start gap-3 mb-4">
                  <span className="text-3xl">{p.emoji}</span>
                  <div>
                    <h3 className="text-lg font-bold">{p.name}</h3>
                    <p className="text-xs" style={{ color: "var(--text-muted)" }}>
                      {p.years} · {p.returns}
                    </p>
                  </div>
                </div>

                <p className="text-sm font-medium mb-4 leading-relaxed" style={{ color: "var(--gold-light)" }}>
                  &ldquo;{p.philosophy}&rdquo;
                </p>

                <ul className="space-y-1.5 mb-5">
                  {p.principles.map((pr) => (
                    <li key={pr} className="flex items-center gap-2 text-sm" style={{ color: "var(--text-muted)" }}>
                      <span className="w-1 h-1 rounded-full flex-shrink-0" style={{ background: "var(--gold)" }} />
                      {pr}
                    </li>
                  ))}
                </ul>

                <blockquote className="border-l-2 pl-3 text-xs italic leading-relaxed" style={{ borderColor: "var(--gold)", color: "var(--text-muted)" }}>
                  &ldquo;{p.quote}&rdquo;
                </blockquote>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Quiz */}
      <section id="quiz" className="py-24 px-4 sm:px-6 border-t" style={{ borderColor: "var(--border)", background: "var(--surface)" }}>
        <div className="max-w-2xl mx-auto text-center">
          <p className="text-sm font-semibold uppercase tracking-widest mb-3" style={{ color: "var(--gold)" }}>
            Find Your Legend
          </p>
          <h2 className="text-4xl sm:text-5xl font-extrabold tracking-tight mb-4">
            Which investor are you?
          </h2>
          <p className="text-lg mb-10" style={{ color: "var(--text-muted)" }}>
            Four questions. Discover whether you think like Buffett, Lynch, or Dalio.
          </p>
          <PersonaQuiz />
        </div>
      </section>

      {/* How it works */}
      <section className="py-24 px-4 sm:px-6">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-14">
            <p className="text-sm font-semibold uppercase tracking-widest mb-3" style={{ color: "var(--gold)" }}>
              How it works
            </p>
            <h2 className="text-4xl sm:text-5xl font-extrabold tracking-tight">
              From philosophy to insight in seconds.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {howItWorks.map((item) => (
              <div key={item.step} className="text-center">
                <div
                  className="w-12 h-12 rounded-full flex items-center justify-center text-sm font-bold mx-auto mb-4"
                  style={{ background: "rgba(201,168,76,0.15)", border: "1px solid rgba(201,168,76,0.4)", color: "var(--gold-light)" }}
                >
                  {item.step}
                </div>
                <h3 className="text-xl font-bold mb-2">{item.title}</h3>
                <p className="text-sm leading-relaxed" style={{ color: "var(--text-muted)" }}>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="py-24 px-4 sm:px-6 border-t" style={{ borderColor: "var(--border)", background: "var(--surface)" }}>
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-14">
            <p className="text-sm font-semibold uppercase tracking-widest mb-3" style={{ color: "var(--gold)" }}>
              Pricing
            </p>
            <h2 className="text-4xl font-extrabold tracking-tight mb-3">
              Start free. Upgrade when you&apos;re ready.
            </h2>
            <p className="text-lg" style={{ color: "var(--text-muted)" }}>
              Early waitlist members get 3 months of Pro free at launch.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                name: "Free",
                price: "$0",
                period: "forever",
                features: ["1 persona (Buffett)", "5 AI analyses / month", "Basic portfolio view", "Mobile app access"],
                cta: "Get started free",
                highlight: false,
              },
              {
                name: "Pro",
                price: "$9.99",
                period: "/ month",
                features: ["All 3 personas", "Unlimited analyses", "Portfolio optimization", "Weekly legend digest email", "Priority support"],
                cta: "Join waitlist — Pro free for 3 months",
                highlight: true,
              },
              {
                name: "Premium",
                price: "$24.99",
                period: "/ month",
                features: ["Everything in Pro", "Real-time alerts", "Backtesting engine", "Custom persona blending", "API access"],
                cta: "Join waitlist",
                highlight: false,
              },
            ].map((tier) => (
              <div
                key={tier.name}
                className="rounded-2xl border p-6 flex flex-col"
                style={{
                  background: tier.highlight ? "rgba(201,168,76,0.06)" : "var(--surface-2)",
                  borderColor: tier.highlight ? "rgba(201,168,76,0.5)" : "var(--border)",
                }}
              >
                {tier.highlight && (
                  <div className="text-xs font-bold uppercase tracking-wider mb-3" style={{ color: "var(--gold)" }}>
                    Most Popular
                  </div>
                )}
                <h3 className="text-xl font-bold mb-1">{tier.name}</h3>
                <div className="mb-4">
                  <span className="text-3xl font-extrabold">{tier.price}</span>
                  <span className="text-sm ml-1" style={{ color: "var(--text-muted)" }}>{tier.period}</span>
                </div>

                <ul className="space-y-2 mb-6 flex-1">
                  {tier.features.map((f) => (
                    <li key={f} className="flex items-center gap-2 text-sm" style={{ color: "var(--text-muted)" }}>
                      <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                        <circle cx="7" cy="7" r="7" fill="rgba(201,168,76,0.2)" />
                        <path d="M4 7l2 2 4-4" stroke="#e8c56a" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                      {f}
                    </li>
                  ))}
                </ul>

                <a
                  href="#waitlist"
                  className={`block text-center py-3 rounded-xl text-sm font-bold transition-all ${tier.highlight ? "gold-btn" : "border"}`}
                  style={!tier.highlight ? { borderColor: "var(--border)", color: "var(--text)" } : {}}
                >
                  {tier.cta}
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Social Proof */}
      <section className="py-20 px-4 sm:px-6">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-sm font-semibold uppercase tracking-widest mb-3" style={{ color: "var(--gold)" }}>
            Why Now
          </p>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight mb-4">
            The way people invest is changing.
          </h2>
          <p className="text-lg mb-12 max-w-2xl mx-auto" style={{ color: "var(--text-muted)" }}>
            88% of Millennial investors and 75% of Gen Z investors now use AI tools in their investment decisions. Archetype gives that AI a philosophy.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {[
              { quote: "Finally — an AI tool that thinks like a real investor, not a calculator.", name: "Beta tester, early access", },
              { quote: "I've been trying to invest like Buffett for years. This is the first tool that actually explains his reasoning.", name: "Finance subreddit member", },
              { quote: "The Dalio all-weather lens changed how I think about portfolio construction.", name: "Independent investor, waitlist signup", },
            ].map((t, i) => (
              <div
                key={i}
                className="rounded-xl border p-5 text-left"
                style={{ background: "var(--surface)", borderColor: "var(--border)" }}
              >
                <p className="text-sm leading-relaxed mb-4 italic" style={{ color: "var(--text-muted)" }}>
                  &ldquo;{t.quote}&rdquo;
                </p>
                <p className="text-xs font-semibold" style={{ color: "var(--gold-light)" }}>— {t.name}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Waitlist CTA Footer */}
      <section id="waitlist" className="py-24 px-4 sm:px-6 border-t" style={{ borderColor: "var(--border)", background: "var(--surface)" }}>
        <div className="max-w-lg mx-auto text-center">
          <div
            className="w-16 h-16 rounded-full flex items-center justify-center text-2xl mx-auto mb-6"
            style={{ background: "rgba(201,168,76,0.12)", border: "1px solid rgba(201,168,76,0.3)" }}
          >
            🚀
          </div>
          <h2 className="text-4xl font-extrabold tracking-tight mb-3">
            Get early access.
          </h2>
          <p className="text-lg mb-8" style={{ color: "var(--text-muted)" }}>
            Join the waitlist. Early members get 3 months of Pro free and first access to new personas.
          </p>
          <WaitlistForm variant="footer" />
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-4 sm:px-6 border-t" style={{ borderColor: "var(--border)" }}>
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-xs" style={{ color: "var(--text-muted)" }}>
          <span className="font-bold text-base gold-text">Archetype</span>
          <span>Invest like the legends. &copy; {new Date().getFullYear()} Archetype Inc.</span>
          <div className="flex gap-4">
            <a href="#" className="hover:opacity-80 transition-opacity">Privacy</a>
            <a href="#" className="hover:opacity-80 transition-opacity">Terms</a>
            <a href="#" className="hover:opacity-80 transition-opacity">Contact</a>
          </div>
        </div>
      </footer>

    </div>
  );
}
