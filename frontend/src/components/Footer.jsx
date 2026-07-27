export default function Footer() {
  return (
    <footer className="bg-ink">
      <div className="max-w-5xl mx-auto px-6 py-12">
        <p className="text-sm text-canvas-soft/80 max-w-2xl leading-relaxed">
          Solo portfolio project built while researching Google's Software Application Development
          Apprenticeship (India, March 2027 start). Scam-pattern rules are sourced from public 2025–2026
          reporting; the classifier is trained on synthetic data, not real transactions; translations are
          prototype-quality and would need native-speaker review before any real deployment. No real
          payments are processed anywhere in this demo.
        </p>
        <p className="text-xs text-canvas-soft/45 mt-4">
          Backend: FastAPI + scikit-learn on Render. Frontend: React + Vite + Tailwind on Vercel.
        </p>
      </div>
    </footer>
  );
}
