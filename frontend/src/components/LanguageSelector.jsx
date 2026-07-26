import { LANGUAGES } from "../data/uiStrings";

export default function LanguageSelector({ value, onChange }) {
  return (
    <div className="flex flex-wrap gap-2">
      {LANGUAGES.map((l) => {
        const active = l.code === value;
        return (
          <button
            key={l.code}
            onClick={() => onChange(l.code)}
            className={`${l.font} px-3.5 py-1.5 rounded-full text-sm font-medium border transition-colors
              ${active
                ? "bg-indigo text-canvas border-indigo"
                : "bg-card text-ink/70 border-ink/10 hover:border-saffron hover:text-ink"}`}
            aria-pressed={active}
          >
            {l.label}
          </button>
        );
      })}
    </div>
  );
}
