import type { ProofBar } from "@/content/types";

/** Horizontal bar comparison. The longest bar fills the track. */
export function ProofBars({ bars, note }: { bars: ProofBar[]; note: string }) {
  const scaleMax = Math.max(...bars.map((bar) => bar.percent));
  return (
    <figure className="flex flex-col gap-5">
      <ul className="flex flex-col gap-5">
        {bars.map((bar, index) => {
          const isResult = index === bars.length - 1;
          return (
            <li key={bar.label} className="flex flex-col gap-2.5">
              <div className="flex items-baseline justify-between gap-4">
                <span className="text-fog">{bar.label}</span>
                {bar.display && (
                  <span className="text-3xl font-light tracking-[-0.04em] text-signal-bright tabular-nums">
                    {bar.display}
                  </span>
                )}
              </div>
              <div className="h-3 w-full overflow-hidden rounded-full bg-line">
                <div
                  className={isResult ? "h-full rounded-full bg-signal" : "h-full rounded-full bg-mist"}
                  style={{ width: `${(bar.percent / scaleMax) * 100}%` }}
                />
              </div>
            </li>
          );
        })}
      </ul>
      <figcaption className="text-sm text-mist">{note}</figcaption>
    </figure>
  );
}
