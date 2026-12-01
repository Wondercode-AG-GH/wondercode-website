import type { ServiceContent } from "@/content";

type Visual = NonNullable<ServiceContent["visual"]>;

const barHeights = [38, 46, 41, 58, 52, 66, 61, 74, 70, 83, 79, 100];
const sheetTilt = [-5, 3, -2];

/** Before: several systems that disagree. After: one dashboard. */
export function DataWarehouseVisual({ visual }: { visual: Visual }) {
  return (
    <figure className="reveal grid gap-10 lg:grid-cols-[1fr_auto_1.25fr] lg:items-center lg:gap-6">
      <div className="relative">
        <p className="mb-5 text-sm text-mist">{visual.beforeLabel}</p>
        <ul className="relative flex flex-col gap-0 pb-2 pl-2 pr-6">
          {visual.sheets.map((sheet, index) => (
            <li
              key={sheet.name}
              className="mt-2 first:mt-0"
              style={{ transform: `rotate(${sheetTilt[index % 3]}deg) translateX(${index * 14}px)` }}
            >
              <div className="rounded-md border border-line-strong bg-[#101010] shadow-[0_18px_40px_rgba(0,0,0,0.6)]">
                <div className="flex items-center gap-2 border-b border-line px-3 py-2">
                  <span aria-hidden="true" className="h-2.5 w-2.5 rounded-full border border-mist" />
                  <span className="truncate text-xs text-mist">{sheet.name}</span>
                </div>
                <div className="grid grid-cols-[1fr_auto] items-end gap-4 px-4 py-3">
                  <div aria-hidden="true" className="flex flex-col gap-1.5">
                    <span className="h-1.5 w-full rounded bg-line" />
                    <span className="h-1.5 w-4/5 rounded bg-line" />
                    <span className="h-1.5 w-3/5 rounded bg-line" />
                  </div>
                  <span className="text-2xl font-light tracking-[-0.03em] text-paper tabular-nums">
                    {sheet.value}
                  </span>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>

      <div
        aria-hidden="true"
        className="relative mx-auto h-12 w-px overflow-hidden bg-line-strong lg:h-px lg:w-20"
      >
        <span className="absolute left-0 top-0 block h-1/3 w-px bg-signal-bright [animation:signal-fall_2.2s_linear_infinite] lg:hidden" />
        <span className="absolute left-0 top-0 hidden h-px w-1/3 bg-signal-bright [animation:signal-run_2.2s_linear_infinite] lg:block" />
      </div>

      <div>
        <p className="mb-5 text-sm text-signal">{visual.afterLabel}</p>
        <div className="overflow-hidden rounded-lg border border-signal/40 bg-surface">
          <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-2 px-5 pt-5 sm:px-7 sm:pt-7">
            <div>
              <p className="text-sm text-mist">{visual.kpiLabel}</p>
              <p className="mt-1 text-4xl font-light tracking-[-0.04em] tabular-nums sm:text-5xl">
                {visual.kpiValue}
              </p>
            </div>
            <p className="flex items-center gap-2 pb-1 text-xs text-fog">
              <span
                aria-hidden="true"
                className="h-1.5 w-1.5 rounded-full bg-signal-bright [animation:signal-pulse_2s_ease-in-out_infinite]"
              />
              {visual.updated}
            </p>
          </div>
          <div aria-hidden="true" className="flex h-36 items-end gap-[3%] px-5 pt-6 sm:h-44 sm:px-7">
            {barHeights.map((height, index) => (
              <span
                key={index}
                className="flex-1 rounded-t-[2px]"
                style={{
                  height: `${height}%`,
                  background:
                    index === barHeights.length - 1
                      ? "linear-gradient(to top, rgba(0,255,136,0.25), #00ff88)"
                      : "linear-gradient(to top, rgba(0,204,102,0.05), rgba(0,204,102,0.55))",
                }}
              />
            ))}
          </div>
          <p className="border-t border-line px-5 py-2 text-xs text-mist sm:px-7">{visual.months}</p>
          <ul className="grid grid-cols-3 border-t border-line text-sm">
            {visual.sources.map((source) => (
              <li key={source.name} className="flex flex-col gap-0.5 border-r border-line px-4 py-3 last:border-r-0 sm:px-7">
                <span className="text-paper">{source.name}</span>
                <span className="text-xs text-mist tabular-nums">
                  <span aria-hidden="true" className="text-signal">✓ </span>
                  {source.time}
                </span>
              </li>
            ))}
          </ul>
        </div>
        <figcaption className="mt-3 text-xs text-mist">{visual.example}</figcaption>
      </div>
    </figure>
  );
}
