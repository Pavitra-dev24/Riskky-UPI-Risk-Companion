import { useEffect, useState } from "react";
import CoolingOffRing from "./CoolingOffRing";
import { UI, SPEECH_LOCALES } from "../data/uiStrings";

const LEVEL_STYLES = {
  safe: { bg: "bg-signal-light", ring: "border-signal", text: "text-signal", dot: "bg-signal" },
  caution: { bg: "bg-caution-light", ring: "border-caution", text: "text-caution", dot: "bg-caution" },
  high_risk: { bg: "bg-alert-light", ring: "border-alert", text: "text-alert", dot: "bg-alert" },
};

function speak(text, lang) {
  if (!("speechSynthesis" in window)) return;
  window.speechSynthesis.cancel();
  const utter = new SpeechSynthesisUtterance(text);
  utter.lang = SPEECH_LOCALES[lang] || "en-IN";
  utter.rate = 0.95;
  window.speechSynthesis.speak(utter);
}

export default function RiskSheet({ result, lang, fontClass, onConfirm, onCancel, onReset }) {
  const [coolingDone, setCoolingDone] = useState(!result.requires_cooling_off);
  const [showDetails, setShowDetails] = useState(false);
  const style = LEVEL_STYLES[result.risk_level];
  const speechSupported = typeof window !== "undefined" && "speechSynthesis" in window;

  useEffect(() => {
    setCoolingDone(!result.requires_cooling_off);
    setShowDetails(false);
  }, [result]);

  return (
    <div className={`rounded-2xl border-2 ${style.ring} ${style.bg} p-5 space-y-4 animate-[slideUp_0.35s_ease]`}>
      <style>{`@keyframes slideUp { from { opacity: 0; transform: translateY(12px);} to { opacity:1; transform: translateY(0);} }`}</style>

      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-2">
          <span className={`w-2.5 h-2.5 rounded-full ${style.dot}`} />
          <span className={`text-xs font-bold uppercase tracking-wider ${style.text}`}>
            {result.risk_level === "safe" ? "Low risk" : result.risk_level === "caution" ? "Caution" : "High risk"}
          </span>
        </div>
        <span className="text-xs font-mono text-ink/40">score {result.risk_score}/100</span>
      </div>

      <p className={`${fontClass} text-lg font-semibold leading-snug text-ink`}>{result.headline}</p>
      <p className={`${fontClass} text-sm leading-relaxed text-ink/80`}>{result.explanation}</p>

      {speechSupported && (
        <button
          onClick={() => speak(`${result.headline}. ${result.explanation}`, lang)}
          className="text-sm font-semibold text-indigo hover:text-saffron-dark transition-colors"
        >
          {UI.listen[lang] || UI.listen.en}
        </button>
      )}

      {result.matched_patterns.length > 0 && (
        <div>
          <button
            onClick={() => setShowDetails((s) => !s)}
            className="text-xs font-semibold text-ink/50 hover:text-ink underline underline-offset-2"
          >
            {UI.showDetails[lang] || UI.showDetails.en} ({result.matched_patterns.length})
          </button>
          {showDetails && (
            <ul className="mt-2 space-y-2">
              {result.matched_patterns.map((m) => (
                <li key={m.id} className="text-xs text-ink/70 bg-card/70 rounded-lg p-2.5 border border-ink/5">
                  <span className="font-semibold text-ink/90">{m.title}</span>
                  <br />
                  {m.detail}
                </li>
              ))}
            </ul>
          )}
        </div>
      )}

      <div className="pt-2 border-t border-ink/10 flex items-center justify-between gap-3 flex-wrap">
        <button
          onClick={onCancel}
          className="px-4 py-2 rounded-lg text-sm font-semibold bg-ink text-canvas hover:bg-ink/85 transition-colors"
        >
          {UI.cancelPayment[lang] || UI.cancelPayment.en}
        </button>

        {!coolingDone ? (
          <div className="flex items-center gap-3">
            <CoolingOffRing
              seconds={result.cooling_off_seconds}
              tone={result.risk_level === "high_risk" ? "alert" : "caution"}
              onComplete={() => setCoolingDone(true)}
            />
            <span className={`${fontClass} text-xs text-ink/60 max-w-[10rem]`}>
              {UI.waitToProceed[lang] || UI.waitToProceed.en}
            </span>
          </div>
        ) : (
          <button
            onClick={onConfirm}
            className={`px-4 py-2 rounded-lg text-sm font-semibold border transition-colors
              ${result.risk_level === "high_risk"
                ? "border-alert text-alert hover:bg-alert hover:text-white"
                : "border-signal text-signal hover:bg-signal hover:text-white"}`}
          >
            {result.risk_level === "safe" ? (UI.confirmPay[lang] || UI.confirmPay.en) : (UI.proceedAnyway[lang] || UI.proceedAnyway.en)}
          </button>
        )}
      </div>

      <button onClick={onReset} className="text-xs text-ink/40 hover:text-ink underline underline-offset-2">
        {UI.startOver[lang] || UI.startOver.en}
      </button>
    </div>
  );
}
