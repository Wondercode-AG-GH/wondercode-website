import type { FlowColumn } from "@/content/types";

function Connector() {
  return (
    <div
      aria-hidden="true"
      className="relative mx-auto h-8 w-px overflow-hidden bg-line-strong lg:mx-0 lg:h-px lg:w-full lg:self-center"
    >
      <span className="absolute left-0 top-0 block h-1/3 w-px bg-signal-bright [animation:signal-fall_2.6s_linear_infinite] lg:hidden" />
      <span className="absolute left-0 top-0 hidden h-px w-1/3 bg-signal-bright [animation:signal-run_2.6s_linear_infinite] lg:block" />
    </div>
  );
}

/**
 * Three-stage flow built from real text, so it stays readable on a phone
 * and for crawlers.
 */
export function FlowDiagram({
  columns,
  label,
}: {
  columns: FlowColumn[];
  label: string;
}) {
  return (
    <figure aria-label={label} className="reveal relative">
      <div className="grid lg:grid-cols-[1fr_56px_1.15fr_56px_1fr] lg:items-stretch">
        {columns.map((column, index) => {
          const isCore = index === 1;
          return (
            <div key={column.label} className="contents">
              {index > 0 && <Connector />}
              <div
                className={
                  isCore
                    ? "relative overflow-hidden rounded-lg border border-signal/50 bg-surface p-5"
                    : "rounded-lg border border-line bg-surface/60 p-5"
                }
              >
                {isCore && (
                  <div aria-hidden="true" className="beams beams-level opacity-30 [--beam-level:60%]" />
                )}
                <figcaption className={`relative mb-4 text-sm ${isCore ? "text-signal" : "text-mist"}`}>
                  {column.label}
                </figcaption>
                <ul className="relative flex flex-col">
                  {column.nodes.map((node, nodeIndex) => (
                    <li
                      key={node}
                      className={`flex items-baseline justify-between gap-4 border-t py-3 ${
                        isCore ? "border-white/10 text-paper" : "border-line text-fog"
                      }`}
                    >
                      <span>{node}</span>
                      {isCore && (
                        <span className="text-xs tabular-nums text-mist">
                          {String(nodeIndex + 1).padStart(2, "0")}
                        </span>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          );
        })}
      </div>
    </figure>
  );
}
