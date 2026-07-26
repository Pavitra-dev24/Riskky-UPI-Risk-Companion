import { useEffect, useState } from "react";

const SIZE = 64;
const STROKE = 5;
const RADIUS = (SIZE - STROKE) / 2;
const CIRC = 2 * Math.PI * RADIUS;

export default function CoolingOffRing({ seconds, onComplete, tone = "alert" }) {
  const [remaining, setRemaining] = useState(seconds);

  useEffect(() => {
    setRemaining(seconds);
    if (seconds <= 0) {
      onComplete?.();
      return;
    }
    const start = Date.now();
    const total = seconds * 1000;
    const interval = setInterval(() => {
      const elapsed = Date.now() - start;
      const left = Math.max(0, total - elapsed);
      setRemaining(left / 1000);
      if (left <= 0) {
        clearInterval(interval);
        onComplete?.();
      }
    }, 50);
    return () => clearInterval(interval);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [seconds]);

  const progress = seconds > 0 ? remaining / seconds : 0;
  const offset = CIRC * progress;
  const color = tone === "alert" ? "#C1442E" : "#C9832B";

  return (
    <div className="relative inline-flex items-center justify-center" style={{ width: SIZE, height: SIZE }}>
      <svg width={SIZE} height={SIZE} className="-rotate-90">
        <circle cx={SIZE / 2} cy={SIZE / 2} r={RADIUS} stroke="#EADFD3" strokeWidth={STROKE} fill="none" />
        <circle
          cx={SIZE / 2} cy={SIZE / 2} r={RADIUS}
          stroke={color} strokeWidth={STROKE} fill="none"
          strokeDasharray={CIRC}
          strokeDashoffset={offset}
          strokeLinecap="round"
          style={{ transition: "stroke-dashoffset 60ms linear" }}
        />
      </svg>
      <span className="absolute font-display font-semibold text-sm text-ink">
        {remaining > 0 ? remaining.toFixed(1) : "✓"}
      </span>
    </div>
  );
}
