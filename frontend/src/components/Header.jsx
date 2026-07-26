import { UI } from "../data/uiStrings";

export default function Header({ lang, fontClass }) {
  return (
    <header className="max-w-5xl mx-auto px-6 pt-12 pb-6">
      <span className="inline-block text-[11px] font-semibold uppercase tracking-widest text-saffron-dark bg-saffron/10 px-2.5 py-1 rounded-full">
        Portfolio prototype · not affiliated with Google, NPCI, or any bank
      </span>
      <h1 className="font-display text-4xl sm:text-5xl font-bold text-ink mt-4 leading-[1.05]">
        Vernacular UPI<br className="hidden sm:block" /> Risk Companion
      </h1>
      <p className={`${fontClass} text-lg text-ink/70 mt-3 max-w-xl`}>
        {UI.tagline[lang] || UI.tagline.en}
      </p>
    </header>
  );
}
