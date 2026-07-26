import { UI } from "../data/uiStrings";
import RiskSheet from "./RiskSheet";

export default function PhoneMock({
  payee, amount, lang, fontClass,
  status, result, loading, error,
  onCheck, onConfirm, onCancel, onReset,
}) {
  return (
    <div className="relative mx-auto w-full max-w-[380px]">
      <div className="rounded-[2.25rem] border-[10px] border-ink bg-ink shadow-soft overflow-hidden">
        <div className="bg-indigo px-5 pt-5 pb-4">
          <div className="flex items-center justify-between">
            <span className="font-display font-semibold text-canvas text-sm tracking-tight">PaySaathi</span>
            <span className="text-[10px] text-canvas/50 font-body uppercase tracking-wider">demo</span>
          </div>
        </div>

        <div className="bg-card min-h-[420px] px-5 py-6 flex flex-col gap-5">
          <div>
            <p className="text-xs uppercase tracking-wide text-ink/40 font-semibold">{UI.payTo[lang] || UI.payTo.en}</p>
            <p className="font-display font-semibold text-ink text-base mt-1">{payee}</p>
          </div>

          <div className="text-center py-4">
            <span className="font-display text-4xl font-bold text-ink">₹{Number(amount).toLocaleString("en-IN")}</span>
          </div>

          {status === "idle" && (
            <button
              onClick={onCheck}
              disabled={loading}
              className="mt-auto w-full bg-saffron hover:bg-saffron-dark disabled:opacity-60 text-white font-semibold py-3 rounded-xl transition-colors"
            >
              {loading ? (UI.checking[lang] || UI.checking.en) : (UI.checkPayment[lang] || UI.checkPayment.en)}
            </button>
          )}

          {error && (
            <p className="text-xs text-alert bg-alert-light rounded-lg p-2">{error}</p>
          )}

          {status === "result" && result && (
            <RiskSheet
              result={result}
              lang={lang}
              fontClass={fontClass}
              onConfirm={onConfirm}
              onCancel={onCancel}
              onReset={onReset}
            />
          )}

          {status === "confirmed" && (
            <div className="text-center py-6">
              <div className="w-12 h-12 rounded-full bg-signal-light border-2 border-signal text-signal flex items-center justify-center mx-auto text-xl">✓</div>
              <p className="mt-3 font-semibold text-ink">Payment confirmed (demo)</p>
              <button onClick={onReset} className="mt-3 text-xs text-ink/40 hover:text-ink underline underline-offset-2">
                {UI.startOver[lang] || UI.startOver.en}
              </button>
            </div>
          )}

          {status === "cancelled" && (
            <div className="text-center py-6">
              <div className="w-12 h-12 rounded-full bg-ink/5 border-2 border-ink/20 text-ink/60 flex items-center justify-center mx-auto text-xl">✕</div>
              <p className="mt-3 font-semibold text-ink">Payment cancelled</p>
              <button onClick={onReset} className="mt-3 text-xs text-ink/40 hover:text-ink underline underline-offset-2">
                {UI.startOver[lang] || UI.startOver.en}
              </button>
            </div>
          )}
        </div>
      </div>
      <p className="text-center text-xs text-ink/40 mt-3">{UI.demoNote[lang] || UI.demoNote.en}</p>
    </div>
  );
}
