const STEPS = [
  { key: "start", label: "Scan or enter", desc: "A QR scan, a typed handle, or a collect request arrives." },
  { key: "pause", label: "This tool's moment", desc: "Rules + a small classifier score the transaction's shape and explain it in your language, before you act." },
  { key: "act", label: "You decide", desc: "Confirm, or cancel — the decision always stays with you." },
];

export default function HowItWorks() {
  return (
    <section className="max-w-5xl mx-auto px-6 py-16">
      <h2 className="font-display text-2xl font-bold text-ink">Why this exists</h2>
      <p className="text-ink/70 mt-3 max-w-2xl leading-relaxed">
        Google Pay carries roughly a third of India's UPI volume, and as of late 2025 hadn't yet
        adopted the government's phone-number-level Fraud Risk Indicator. That signal, even fully
        rolled out, says nothing about what a specific transaction looks like in context — a
        collect request disguised as a refund, a QR code with a pre-filled amount, a caller asking
        for screen-share access. This prototype targets that different, narrower gap: the ten
        seconds before a PIN is entered, explained in plain language rather than financial jargon.
      </p>

      <div className="mt-10 grid grid-cols-1 sm:grid-cols-3 gap-6">
        {STEPS.map((s, i) => (
          <div key={s.key} className="relative pl-5 border-l-2 border-saffron/40">
            <span className="absolute -left-[7px] top-0 w-3 h-3 rounded-full bg-saffron" />
            <p className="text-xs font-semibold uppercase tracking-wide text-saffron-dark">
              {i === 1 ? "You are here" : `Step ${i === 0 ? "before" : "after"}`}
            </p>
            <p className="font-display font-semibold text-ink mt-1">{s.label}</p>
            <p className="text-sm text-ink/60 mt-1">{s.desc}</p>
          </div>
        ))}
      </div>

      <div className="mt-10 grid grid-cols-1 sm:grid-cols-3 gap-4 text-sm">
        <div className="rounded-xl bg-card border border-ink/10 p-4">
          <p className="font-semibold text-ink">Rules engine</p>
          <p className="text-ink/60 mt-1">Ten explainable checks written directly from documented 2025–2026 UPI scam patterns.</p>
        </div>
        <div className="rounded-xl bg-card border border-ink/10 p-4">
          <p className="font-semibold text-ink">Blended classifier</p>
          <p className="text-ink/60 mt-1">A logistic-regression model trained on synthetic data generalises across feature combinations the rules don't individually cover.</p>
        </div>
        <div className="rounded-xl bg-card border border-ink/10 p-4">
          <p className="font-semibold text-ink">Vernacular layer</p>
          <p className="text-ink/60 mt-1">Explanations in seven Indian languages, read aloud — not a legal disclaimer in translation.</p>
        </div>
      </div>
    </section>
  );
}
