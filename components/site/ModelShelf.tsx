import type { ServiceContent } from "@/content";

type Model = NonNullable<ServiceContent["selfHosting"]>["models"][number];

const beamLevels = ["46%", "64%", "38%", "56%", "30%", "44%"];

/** The open models we host, as a row of panels with rising light. */
export function ModelShelf({ models }: { models: Model[] }) {
  return (
    <ul className="grid grid-cols-2 border-l border-t border-line sm:grid-cols-3 lg:grid-cols-6">
      {models.map((model, index) => (
        <li
          key={model.name}
          tabIndex={0}
          className="beam-panel relative flex min-h-[176px] flex-col overflow-hidden border-b border-r border-line p-4 sm:min-h-[280px] sm:p-5"
          style={{ ["--beam-level" as string]: beamLevels[index % beamLevels.length] }}
        >
          <div aria-hidden="true" className="beams beams-level opacity-80" />
          <span className="relative text-xs text-mist">{model.maker}</span>
          <span className="relative mt-1 text-2xl font-light tracking-[-0.03em] text-paper sm:text-3xl">
            {model.name}
          </span>
          <span className="relative mt-auto hyphens-auto break-words bg-ink/80 pt-2 text-[13px] leading-snug text-fog sm:text-sm">
            {model.use}
          </span>
        </li>
      ))}
    </ul>
  );
}
