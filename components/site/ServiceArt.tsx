import type { CSSProperties, ReactNode } from "react";
import type { Locale, ServiceSlug } from "@/lib/site";
import { SoftwareScreen, SoftwareScreenPhone, WarehouseScreen, WarehouseScreenPhone } from "./ProductScreens";

/**
 * One animated illustration per service. Pure SVG and CSS, rendered on the
 * server. All motion lives in globals.css (classes starting with "art-") and
 * stops under prefers-reduced-motion.
 */

const green = "#00cc66";
const bright = "#00ff88";
const dim = "#2e2e2e";
const mid = "#4a4a4a";

const copy = {
  de: {
    dataWarehouse: { dashboard: "Dashboard", assistant: "KI-Assistent" },
    ai: {
      recording: "Aufnahme",
      transcript: "Transkript",
      language: "Schweizerdeutsch",
      speakerOne: "Sprecherin 1",
      speakerTwo: "Sprecher 2",
      server: "Läuft auf deinem Server",
      offline: "Keine Daten verlassen das Haus",
    },
    salesforce: {
      record: "Verkaufschance",
      title: "Muster AG · Jahresvertrag",
      stages: ["Lead", "Qualifiziert", "Angebot", "Verhandlung", "Gewonnen"],
      amount: "Betrag",
      close: "Abschluss",
      closeValue: "30. Juni",
      owner: "Nächster Schritt",
      ownerValue: "Angebot nachfassen",
      agentLine: ["Follow-up an Frau Keller", "ist vorbereitet."],
      agentButton: "Prüfen und senden",
    },
  },
  en: {
    dataWarehouse: { dashboard: "Dashboard", assistant: "AI assistant" },
    ai: {
      recording: "Recording",
      transcript: "Transcript",
      language: "Swiss German",
      speakerOne: "Speaker 1",
      speakerTwo: "Speaker 2",
      server: "Runs on your server",
      offline: "No data leaves the building",
    },
    salesforce: {
      record: "Opportunity",
      title: "Muster AG · Annual contract",
      stages: ["Lead", "Qualified", "Quote", "Negotiation", "Won"],
      amount: "Amount",
      close: "Close date",
      closeValue: "30 June",
      owner: "Next step",
      ownerValue: "Follow up on quote",
      agentLine: ["Follow-up to Ms Keller", "is ready."],
      agentButton: "Review and send",
    },
  },
} as const;

const delay = (seconds: number): CSSProperties => ({ animationDelay: `${seconds}s` });

/** A light pulse travelling along a path. */
function Flow({
  d,
  wait = 0,
  duration = 3.2,
  color = bright,
  width = 2,
}: {
  d: string;
  wait?: number;
  duration?: number;
  color?: string;
  width?: number;
}) {
  return (
    <path
      d={d}
      pathLength={100}
      className="art-flow"
      stroke={color}
      strokeWidth={width}
      strokeLinecap="round"
      fill="none"
      style={{ animationDelay: `${wait}s`, animationDuration: `${duration}s` }}
    />
  );
}

function Wire({ d, color = dim }: { d: string; color?: string }) {
  return <path d={d} stroke={color} strokeWidth={1} fill="none" />;
}

function Frame({ id, children }: { id: string; children: ReactNode }) {
  return (
    <svg viewBox="0 0 600 420" className="art block h-auto w-full" fill="none" aria-hidden="true">
      <defs>
        <radialGradient id={`${id}-glow`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor={bright} stopOpacity="0.32" />
          <stop offset="60%" stopColor={green} stopOpacity="0.06" />
          <stop offset="100%" stopColor={green} stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${id}-top`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={bright} stopOpacity="0.34" />
          <stop offset="100%" stopColor={green} stopOpacity="0.05" />
        </linearGradient>
        <linearGradient id={`${id}-fade`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={bright} stopOpacity="0.3" />
          <stop offset="100%" stopColor={green} stopOpacity="0" />
        </linearGradient>
        <linearGradient id={`${id}-bar`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={bright} stopOpacity="0.95" />
          <stop offset="100%" stopColor={green} stopOpacity="0.25" />
        </linearGradient>
        <filter id={`${id}-blur`} x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="6" />
        </filter>
      </defs>
      {children}
    </svg>
  );
}

/* ---------------------------------------------------------------- */
/* Data warehouse: three isometric layers, sources in, dashboard out */
/* ---------------------------------------------------------------- */

const plate = { cx: 300, w: 150, h: 78, depth: 14 };

function isoPoint(cy: number, s: number, t: number) {
  const topX = plate.cx;
  const topY = cy - plate.h;
  return {
    x: topX + s * plate.w - t * plate.w,
    y: topY + s * plate.h + t * plate.h,
  };
}

function Plate({
  cy,
  top,
  side,
  stroke,
  children,
}: {
  cy: number;
  top: string;
  side: string;
  stroke: string;
  children?: ReactNode;
}) {
  const { cx, w, h, depth } = plate;
  return (
    <g>
      <polygon
        points={`${cx - w},${cy} ${cx},${cy + h} ${cx},${cy + h + depth} ${cx - w},${cy + depth}`}
        fill={side}
        stroke={stroke}
        strokeOpacity={0.5}
      />
      <polygon
        points={`${cx + w},${cy} ${cx},${cy + h} ${cx},${cy + h + depth} ${cx + w},${cy + depth}`}
        fill={side}
        stroke={stroke}
        strokeOpacity={0.35}
      />
      <polygon
        points={`${cx},${cy - h} ${cx + w},${cy} ${cx},${cy + h} ${cx - w},${cy}`}
        fill={top}
        stroke={stroke}
        strokeLinejoin="round"
      />
      {children}
    </g>
  );
}

function PlateGrid({ cy, color, opacity }: { cy: number; color: string; opacity: number }) {
  const lines = [1, 2, 3, 4].flatMap((index) => {
    const ratio = index / 5;
    const a = isoPoint(cy, ratio, 0);
    const b = isoPoint(cy, ratio, 1);
    const c = isoPoint(cy, 0, ratio);
    const e = isoPoint(cy, 1, ratio);
    return [
      <line key={`s${index}`} x1={a.x} y1={a.y} x2={b.x} y2={b.y} />,
      <line key={`t${index}`} x1={c.x} y1={c.y} x2={e.x} y2={e.y} />,
    ];
  });
  return (
    <g stroke={color} strokeOpacity={opacity} strokeWidth={1}>
      {lines}
    </g>
  );
}

function IsoBar({
  cy,
  s,
  t,
  height,
  fill,
  wait,
}: {
  cy: number;
  s: number;
  t: number;
  height: number;
  fill: string;
  wait: number;
}) {
  const base = isoPoint(cy, s, t);
  const w = 15;
  const h = 7.8;
  const top = base.y - height;
  return (
    <g>
      <polygon
        points={`${base.x - w},${top} ${base.x},${top + h} ${base.x},${base.y + h} ${base.x - w},${base.y}`}
        fill={fill}
        opacity={0.75}
      />
      <polygon
        points={`${base.x + w},${top} ${base.x},${top + h} ${base.x},${base.y + h} ${base.x + w},${base.y}`}
        fill={fill}
        opacity={0.4}
      />
      <polygon
        points={`${base.x},${top - h} ${base.x + w},${top} ${base.x},${top + h} ${base.x - w},${top}`}
        fill={bright}
        className="art-pulse"
        style={delay(wait)}
      />
    </g>
  );
}

const rawDots = [
  [0.18, 0.3], [0.3, 0.62], [0.42, 0.2], [0.55, 0.48], [0.62, 0.8], [0.75, 0.35],
  [0.82, 0.62], [0.28, 0.85], [0.5, 0.7], [0.7, 0.14], [0.14, 0.58], [0.88, 0.86],
  [0.4, 0.42], [0.6, 0.28], [0.36, 0.1],
];

/** How the data moves: sources in, three layers, dashboard and assistant out. */
export function DataFlowArt({ locale }: { locale: Locale }) {
  const id = "art-dwh";
  const labels = copy[locale].dataWarehouse;
  const bottom = 292;
  const middle = 218;
  const upper = 144;
  const sources = [100, 168, 236, 304];
  const pillars = [
    { x: 150, from: bottom, to: middle + plate.depth },
    { x: 150, from: middle, to: upper + plate.depth },
    { x: 450, from: bottom, to: middle + plate.depth },
    { x: 450, from: middle, to: upper + plate.depth },
    { x: 300, from: bottom + plate.h, to: middle + plate.h + plate.depth },
    { x: 300, from: middle + plate.h, to: upper + plate.h + plate.depth },
  ];

  return (
    <Frame id={id}>
      <ellipse cx="300" cy="388" rx="230" ry="34" fill={`url(#${id}-glow)`} />

      {sources.map((y, index) => {
        const d = `M54 ${y} C 112 ${y}, 96 ${bottom}, 150 ${bottom}`;
        return (
          <g key={y}>
            <Wire d={d} />
            <Flow d={d} wait={index * 0.7} duration={3.4} />
            <rect x="26" y={y - 14} width="28" height="28" rx="6" fill="#0a0a0a" stroke={mid} />
            <path
              d={`M33 ${y - 5}h14M33 ${y}h9M33 ${y + 5}h12`}
              stroke={index === 1 ? bright : "#8f8f8f"}
              strokeWidth="1.5"
              strokeLinecap="round"
            />
          </g>
        );
      })}

      <g className="art-float">
        <Plate cy={bottom} top="#0b0b0b" side="#060606" stroke={dim}>
          {rawDots.map(([s, t], index) => {
            const point = isoPoint(bottom, s, t);
            return (
              <circle
                key={index}
                cx={point.x}
                cy={point.y}
                r="1.8"
                fill={index % 4 === 0 ? bright : "#6a6a6a"}
                className="art-pulse"
                style={delay(index * 0.22)}
              />
            );
          })}
        </Plate>

        {[pillars[0], pillars[2], pillars[4]].map((pillar, index) => (
          <g key={`low-${pillar.x}`}>
            <line x1={pillar.x} y1={pillar.from} x2={pillar.x} y2={pillar.to} stroke={dim} />
            <Flow d={`M${pillar.x} ${pillar.from} V ${pillar.to}`} wait={index * 0.5} duration={2.2} />
          </g>
        ))}

        <Plate cy={middle} top="#0c1210" side="#070a08" stroke="#35584a">
          <PlateGrid cy={middle} color={green} opacity={0.28} />
        </Plate>

        {[pillars[1], pillars[3], pillars[5]].map((pillar, index) => (
          <g key={`high-${pillar.x}`}>
            <line x1={pillar.x} y1={pillar.from} x2={pillar.x} y2={pillar.to} stroke="#35584a" />
            <Flow d={`M${pillar.x} ${pillar.from} V ${pillar.to}`} wait={0.9 + index * 0.5} duration={2.2} />
          </g>
        ))}

        <Plate cy={upper} top={`url(#${id}-top)`} side="rgba(0,204,102,0.14)" stroke={bright}>
          <PlateGrid cy={upper} color={bright} opacity={0.16} />
          <IsoBar cy={upper} s={0.26} t={0.5} height={24} fill={`url(#${id}-bar)`} wait={0} />
          <IsoBar cy={upper} s={0.44} t={0.5} height={40} fill={`url(#${id}-bar)`} wait={0.4} />
          <IsoBar cy={upper} s={0.62} t={0.5} height={32} fill={`url(#${id}-bar)`} wait={0.8} />
          <IsoBar cy={upper} s={0.8} t={0.5} height={58} fill={`url(#${id}-bar)`} wait={1.2} />
        </Plate>
      </g>

      <Wire d="M450 144 C 492 144, 528 132, 528 104" color="#35584a" />
      <Flow d="M450 144 C 492 144, 528 132, 528 104" wait={1.4} duration={2.6} />
      <g>
        <rect x="474" y="28" width="112" height="76" rx="8" fill="#0a0a0a" stroke={bright} strokeOpacity="0.7" />
        <text x="486" y="46" fontSize="9" fill="#8f8f8f">{labels.dashboard}</text>
        <rect x="486" y="53" width="56" height="9" rx="2" fill="#ededed" />
        <path
          d="M486 94 L502 86 L516 90 L532 76 L548 80 L574 66"
          pathLength={100}
          className="art-draw"
          stroke={bright}
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="574" cy="66" r="3" fill={bright} className="art-pulse" />
      </g>

      <Wire d="M450 144 C 500 150, 530 150, 530 178" color="#35584a" />
      <Flow d="M450 144 C 500 150, 530 150, 530 178" wait={2.4} duration={2.6} />
      <g>
        <rect x="474" y="178" width="112" height="104" rx="8" fill="#0a0a0a" stroke={bright} strokeOpacity="0.7" />
        <path
          d="M490 190 L492.2 195.8 L498 198 L492.2 200.2 L490 206 L487.8 200.2 L482 198 L487.8 195.8 Z"
          fill={bright}
          className="art-pulse"
        />
        <text x="504" y="201.5" fontSize="9" fill="#8f8f8f">{labels.assistant}</text>
        <g className="art-build" style={delay(0.2)}>
          <rect x="506" y="212" width="70" height="18" rx="9" fill="#1a1a1a" />
          <rect x="516" y="219" width="50" height="4" rx="2" fill="#8f8f8f" />
        </g>
        <g className="art-build" style={delay(0.8)}>
          <rect x="484" y="238" width="86" height="34" rx="9" fill="rgba(0,204,102,0.16)" stroke={green} strokeOpacity="0.6" />
          <rect x="494" y="247" width="62" height="4" rx="2" fill={bright} />
          <rect x="494" y="258" width="40" height="4" rx="2" fill={bright} opacity="0.6" />
        </g>
      </g>
    </Frame>
  );
}

/* ---------------------------------------------------------------- */
/* AI: a Swiss German conversation becomes text, on your own server  */
/* ---------------------------------------------------------------- */

const waveHeights = [10, 18, 30, 22, 40, 54, 34, 46, 62, 38, 26, 48, 58, 36, 20, 30, 44, 28, 16, 34, 50, 30, 18, 26, 12, 20, 10, 6];

function AiArt({ locale }: { locale: Locale }) {
  const id = "art-ai";
  const labels = copy[locale].ai;
  const chips = [
    { name: "Whisper", x: 378, y: 306, width: 84, active: true },
    { name: "Qwen", x: 470, y: 306, width: 88, active: false },
    { name: "DeepSeek", x: 378, y: 338, width: 96, active: false },
    { name: "Llama", x: 482, y: 338, width: 76, active: false },
  ];

  return (
    <Frame id={id}>
      <ellipse cx="300" cy="396" rx="250" ry="26" fill={`url(#${id}-glow)`} />

      <Wire d="M145 196 V286" color="#35584a" />
      <Flow d="M145 196 V286" duration={2.2} />
      <Wire d="M440 286 V262" color="#35584a" />
      <Flow d="M440 286 V262" wait={1.1} duration={2.2} />

      <g className="art-float">
        <rect x="20" y="46" width="250" height="150" rx="14" fill="#080808" stroke={mid} />
        <circle cx="48" cy="74" r="13" fill="rgba(0,204,102,0.16)" stroke={bright} />
        <rect x="44" y="65" width="8" height="13" rx="4" fill={bright} />
        <path d="M41 74 A7 7 0 0 0 55 74 M48 81 V85" stroke={bright} strokeWidth="1.6" strokeLinecap="round" />
        <text x="70" y="79" fontSize="13" fill="#ededed">{labels.recording}</text>
        <circle cx="222" cy="74.5" r="3.5" fill="#ff5a5a" className="art-pulse" />
        <text x="231" y="79" fontSize="12" fill="#8f8f8f">00:42</text>
        {waveHeights.map((height, index) => (
          <rect
            key={index}
            x={38 + index * 7.8}
            y={140 - height / 2}
            width="4"
            height={height}
            rx="2"
            fill={index < 19 ? bright : "#3a3a3a"}
            className="art-wave"
            style={delay(-index * 0.11)}
          />
        ))}
      </g>

      <g className="art-float" style={delay(-3)}>
        <rect x="296" y="30" width="284" height="232" rx="14" fill="#080808" stroke={bright} strokeOpacity="0.7" />
        <text x="316" y="62" fontSize="13" fill="#ededed">{labels.transcript}</text>
        <rect x="446" y="46" width="118" height="24" rx="12" fill="rgba(0,204,102,0.16)" stroke={green} strokeOpacity="0.6" />
        <text x="505" y="62" fontSize="11" fill={bright} textAnchor="middle">{labels.language}</text>
        <path d="M296 84 H580" stroke={dim} />

        <g className="art-build" style={delay(0.3)}>
          <circle cx="322" cy="110" r="6" fill={bright} />
          <text x="336" y="114" fontSize="11" fill="#8f8f8f">{labels.speakerOne}</text>
          <text x="316" y="138" fontSize="13.5" fill="#ededed">Grüezi, i ha e Frag zu mim Termin.</text>
        </g>
        <g className="art-build" style={delay(1)}>
          <circle cx="322" cy="168" r="6" fill="#8f8f8f" />
          <text x="336" y="172" fontSize="11" fill="#8f8f8f">{labels.speakerTwo}</text>
          <text x="316" y="196" fontSize="13.5" fill="#ededed">Klar, um was gaht&apos;s?</text>
        </g>
        <g className="art-build" style={delay(1.7)}>
          <circle cx="322" cy="226" r="6" fill={bright} />
          <rect x="336" y="221" width="96" height="10" rx="5" fill="#2e2e2e" />
          <rect x="438" y="219" width="2" height="14" fill={bright} className="art-pulse" />
        </g>
      </g>

      <g>
        <rect x="20" y="286" width="560" height="96" rx="14" fill="#060606" stroke={mid} strokeDasharray="2 7" strokeLinecap="round" />
        <rect x="42" y="308" width="52" height="22" rx="5" fill="#0e0e0e" stroke={mid} />
        <rect x="42" y="336" width="52" height="22" rx="5" fill="#0e0e0e" stroke={mid} />
        <circle cx="54" cy="319" r="3" fill={bright} className="art-pulse" />
        <circle cx="54" cy="347" r="3" fill={bright} className="art-pulse" style={delay(1.2)} />
        <path d="M66 319 H84 M66 347 H84" stroke={mid} strokeWidth="2" strokeLinecap="round" />
        <text x="110" y="327" fontSize="14" fill="#ededed">{labels.server}</text>
        <rect x="110" y="341" width="11" height="9" rx="2" fill={bright} />
        <path d="M112.5 341 V338 A3 3 0 0 1 118.5 338 V341" stroke={bright} strokeWidth="1.5" />
        <text x="128" y="350" fontSize="11.5" fill="#8f8f8f">{labels.offline}</text>
        {chips.map((chip) => (
          <g key={chip.name}>
            <rect
              x={chip.x}
              y={chip.y}
              width={chip.width}
              height="24"
              rx="12"
              fill={chip.active ? "rgba(0,204,102,0.16)" : "#0e0e0e"}
              stroke={chip.active ? bright : mid}
            />
            <text
              x={chip.x + chip.width / 2}
              y={chip.y + 16}
              fontSize="11.5"
              fill={chip.active ? bright : "#cfcfcf"}
              textAnchor="middle"
            >
              {chip.name}
            </text>
          </g>
        ))}
      </g>
    </Frame>
  );
}

/* ---------------------------------------------------------------- */
/* Salesforce: a real opportunity record with an agent at work       */
/* ---------------------------------------------------------------- */

function SalesforceArt({ locale }: { locale: Locale }) {
  const id = "art-salesforce";
  const labels = copy[locale].salesforce;
  const current = 3;
  const stageWidth = 104;

  return (
    <Frame id={id}>
      <ellipse cx="300" cy="398" rx="250" ry="24" fill={`url(#${id}-glow)`} />

      <g className="art-float">
        <rect x="20" y="24" width="560" height="362" rx="14" fill="#080808" stroke={mid} />
        <path d="M20 62 H580" stroke={dim} />
        <circle cx="42" cy="43" r="4" fill={mid} />
        <circle cx="56" cy="43" r="4" fill={mid} />
        <circle cx="70" cy="43" r="4" fill={mid} />
        <rect x="40" y="78" width="30" height="30" rx="7" fill="rgba(0,204,102,0.16)" stroke={green} />
        <path d="M48 99 V92 M55 99 V87 M62 99 V94" stroke={bright} strokeWidth="2.2" strokeLinecap="round" />
        <text x="82" y="88" fontSize="11" fill="#8f8f8f">{labels.record}</text>
        <text x="82" y="106" fontSize="16" fill="#ededed">{labels.title}</text>

        {labels.stages.map((stage, index) => {
          const x = 40 + index * stageWidth;
          const done = index < current;
          const active = index === current;
          const points = `${x},128 ${x + stageWidth - 12},128 ${x + stageWidth - 2},143 ${x + stageWidth - 12},158 ${x},158 ${x + 10},143`;
          return (
            <g key={stage}>
              <polygon
                points={points}
                fill={active ? green : done ? "rgba(0,204,102,0.2)" : "#0e0e0e"}
                stroke={active ? bright : done ? green : dim}
                strokeLinejoin="round"
                className={active ? "art-glow" : undefined}
              />
              <text
                x={x + stageWidth / 2 + 3}
                y="147"
                fontSize="11"
                fill={active ? "#030303" : done ? bright : "#8f8f8f"}
                fontWeight={active ? 600 : 400}
                textAnchor="middle"
              >
                {stage}
              </text>
            </g>
          );
        })}

        <text x="40" y="196" fontSize="11" fill="#8f8f8f">{labels.amount}</text>
        <text x="40" y="218" fontSize="20" fill="#ededed">CHF 48&apos;000</text>
        <path d="M40 236 H290" stroke={dim} />
        <text x="40" y="260" fontSize="11" fill="#8f8f8f">{labels.close}</text>
        <text x="40" y="280" fontSize="15" fill="#ededed">{labels.closeValue}</text>
        <path d="M40 298 H290" stroke={dim} />
        <text x="40" y="322" fontSize="11" fill="#8f8f8f">{labels.owner}</text>
        <text x="40" y="342" fontSize="15" fill="#ededed">{labels.ownerValue}</text>

        <rect x="322" y="180" width="238" height="186" rx="12" fill="#050505" stroke={bright} strokeOpacity="0.8" />
        <path
          d="M346 196 L349.5 205.5 L359 209 L349.5 212.5 L346 222 L342.5 212.5 L333 209 L342.5 205.5 Z"
          fill={bright}
          className="art-pulse"
        />
        <text x="370" y="214" fontSize="14" fill="#ededed">Agentforce</text>
        <g className="art-build" style={delay(0.4)}>
          <rect x="338" y="238" width="206" height="62" rx="10" fill="rgba(0,204,102,0.12)" stroke={green} strokeOpacity="0.5" />
          <text x="352" y="264" fontSize="12.5" fill="#ededed">{labels.agentLine[0]}</text>
          <text x="352" y="284" fontSize="12.5" fill="#ededed">{labels.agentLine[1]}</text>
        </g>
        <g className="art-build art-press" style={delay(1.1)}>
          <rect x="338" y="316" width="206" height="34" rx="8" fill={green} />
          <text x="441" y="338" fontSize="13" fill="#030303" fontWeight="600" textAnchor="middle">{labels.agentButton}</text>
        </g>
      </g>
    </Frame>
  );
}

/* ---------------------------------------------------------------- */
/* Phone variants of the AI and Salesforce pictures                   */
/* ---------------------------------------------------------------- */

function PhoneDefs({ id }: { id: string }) {
  return (
    <>
      <defs>
        <radialGradient id={`${id}-glow`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor={bright} stopOpacity="0.3" />
          <stop offset="100%" stopColor={green} stopOpacity="0" />
        </radialGradient>
      </defs>
      <ellipse cx="180" cy="424" rx="160" ry="14" fill={`url(#${id}-glow)`} />
    </>
  );
}

function AiArtPhone({ locale }: { locale: Locale }) {
  const labels = copy[locale].ai;
  const chips = [
    { name: "Whisper", x: 28, width: 76, active: true },
    { name: "Qwen", x: 112, width: 60, active: false },
    { name: "DeepSeek", x: 180, width: 84, active: false },
    { name: "Llama", x: 272, width: 60, active: false },
  ];

  return (
    <svg viewBox="0 0 360 436" className="art block h-auto w-full" fill="none" aria-hidden="true">
      <PhoneDefs id="phone-ai" />
      <Wire d="M180 104 V124" color="#35584a" />
      <Flow d="M180 104 V124" duration={1.8} />
      <Wire d="M180 300 V318" color="#35584a" />
      <Flow d="M180 318 V300" wait={0.9} duration={1.8} />

      <rect x="12" y="10" width="336" height="94" rx="14" fill="#080808" stroke={mid} />
      <circle cx="38" cy="36" r="13" fill="rgba(0,204,102,0.16)" stroke={bright} />
      <rect x="34" y="27" width="8" height="13" rx="4" fill={bright} />
      <path d="M31 36 A7 7 0 0 0 45 36 M38 43 V47" stroke={bright} strokeWidth="1.6" strokeLinecap="round" />
      <text x="60" y="41" fontSize="14" fill="#ededed">{labels.recording}</text>
      <circle cx="296" cy="36.5" r="3.5" fill="#ff5a5a" className="art-pulse" />
      <text x="305" y="41" fontSize="12" fill="#8f8f8f">00:42</text>
      {waveHeights.map((height, index) => (
        <rect
          key={index}
          x={34 + index * 10.6}
          y={76 - (height * 0.6) / 2}
          width="5"
          height={height * 0.6}
          rx="2.5"
          fill={index < 19 ? bright : "#3a3a3a"}
          className="art-wave"
          style={delay(-index * 0.11)}
        />
      ))}

      <rect x="12" y="124" width="336" height="176" rx="14" fill="#080808" stroke={bright} strokeOpacity="0.7" />
      <text x="30" y="151" fontSize="14" fill="#ededed">{labels.transcript}</text>
      <rect x="214" y="134" width="120" height="26" rx="13" fill="rgba(0,204,102,0.16)" stroke={green} strokeOpacity="0.6" />
      <text x="274" y="151" fontSize="11.5" fill={bright} textAnchor="middle">{labels.language}</text>
      <path d="M12 170 H348" stroke={dim} />
      <g className="art-build" style={delay(0.3)}>
        <circle cx="36" cy="190" r="6" fill={bright} />
        <text x="50" y="194" fontSize="11.5" fill="#8f8f8f">{labels.speakerOne}</text>
        <text x="30" y="216" fontSize="15" fill="#ededed">Grüezi, i ha e Frag zu mim Termin.</text>
      </g>
      <g className="art-build" style={delay(1)}>
        <circle cx="36" cy="240" r="6" fill="#8f8f8f" />
        <text x="50" y="244" fontSize="11.5" fill="#8f8f8f">{labels.speakerTwo}</text>
        <text x="30" y="266" fontSize="15" fill="#ededed">Klar, um was gaht&apos;s?</text>
      </g>
      <g className="art-build" style={delay(1.7)}>
        <circle cx="36" cy="284" r="5" fill={bright} />
        <rect x="50" y="279" width="96" height="10" rx="5" fill="#2e2e2e" />
        <rect x="152" y="277" width="2" height="14" fill={bright} className="art-pulse" />
      </g>

      <rect x="12" y="318" width="336" height="94" rx="14" fill="#060606" stroke={mid} strokeDasharray="2 7" strokeLinecap="round" />
      <rect x="28" y="332" width="13" height="10" rx="2" fill={bright} />
      <path d="M30.5 332 V328.5 A4 4 0 0 1 38.5 328.5 V332" stroke={bright} strokeWidth="1.6" />
      <text x="50" y="342" fontSize="13.5" fill="#ededed">{labels.server}</text>
      <text x="28" y="361" fontSize="11" fill="#8f8f8f">{labels.offline}</text>
      {chips.map((chip) => (
        <g key={chip.name}>
          <rect x={chip.x} y="372" width={chip.width} height="26" rx="13" fill={chip.active ? "rgba(0,204,102,0.16)" : "#0e0e0e"} stroke={chip.active ? bright : mid} />
          <text x={chip.x + chip.width / 2} y="389" fontSize="11.5" fill={chip.active ? bright : "#cfcfcf"} textAnchor="middle">{chip.name}</text>
        </g>
      ))}
    </svg>
  );
}

function SalesforceArtPhone({ locale }: { locale: Locale }) {
  const labels = copy[locale].salesforce;
  const stages = labels.stages.slice(1);
  const current = 2;
  const stageWidth = 80;

  return (
    <svg viewBox="0 0 360 436" className="art block h-auto w-full" fill="none" aria-hidden="true">
      <PhoneDefs id="phone-salesforce" />
      <rect x="6" y="6" width="348" height="410" rx="16" fill="#080808" stroke={mid} />
      <rect x="20" y="22" width="32" height="32" rx="8" fill="rgba(0,204,102,0.16)" stroke={green} />
      <path d="M29 45 V37 M36 45 V31 M43 45 V39" stroke={bright} strokeWidth="2.4" strokeLinecap="round" />
      <text x="62" y="34" fontSize="11" fill="#8f8f8f">{labels.record}</text>
      <text x="62" y="52" fontSize="15.5" fill="#ededed">{labels.title}</text>

      {stages.map((stage, index) => {
        const x = 20 + index * stageWidth;
        const done = index < current;
        const active = index === current;
        const points = `${x},70 ${x + stageWidth - 11},70 ${x + stageWidth - 2},84 ${x + stageWidth - 11},98 ${x},98 ${x + 9},84`;
        return (
          <g key={stage}>
            <polygon points={points} fill={active ? green : done ? "rgba(0,204,102,0.2)" : "#0e0e0e"} stroke={active ? bright : done ? green : dim} strokeLinejoin="round" className={active ? "art-glow" : undefined} />
            <text x={x + stageWidth / 2 + 3} y="88" fontSize="10.5" fill={active ? "#030303" : done ? bright : "#8f8f8f"} fontWeight={active ? 600 : 400} textAnchor="middle">{stage}</text>
          </g>
        );
      })}

      <text x="20" y="126" fontSize="11" fill="#8f8f8f">{labels.amount}</text>
      <text x="20" y="150" fontSize="22" fill="#ededed">CHF 48&apos;000</text>
      <text x="212" y="126" fontSize="11" fill="#8f8f8f">{labels.close}</text>
      <text x="212" y="148" fontSize="15.5" fill="#ededed">{labels.closeValue}</text>
      <path d="M20 166 H340" stroke={dim} />

      <rect x="20" y="180" width="320" height="220" rx="12" fill="#050505" stroke={bright} strokeOpacity="0.8" />
      <path d="M44 196 L47.5 205.5 L57 209 L47.5 212.5 L44 222 L40.5 212.5 L31 209 L40.5 205.5 Z" fill={bright} className="art-pulse" />
      <text x="68" y="214" fontSize="15" fill="#ededed">Agentforce</text>
      <g className="art-build" style={delay(0.4)}>
        <rect x="34" y="234" width="292" height="66" rx="10" fill="rgba(0,204,102,0.12)" stroke={green} strokeOpacity="0.5" />
        <text x="48" y="262" fontSize="14" fill="#ededed">{labels.agentLine[0]}</text>
        <text x="48" y="283" fontSize="14" fill="#ededed">{labels.agentLine[1]}</text>
      </g>
      <text x="34" y="322" fontSize="11" fill="#8f8f8f">{labels.owner}</text>
      <text x="34" y="340" fontSize="13.5" fill="#ededed">{labels.ownerValue}</text>
      <g className="art-build art-press" style={delay(1.1)}>
        <rect x="34" y="352" width="292" height="36" rx="9" fill={green} />
        <text x="180" y="375" fontSize="14" fill="#030303" fontWeight="600" textAnchor="middle">{labels.agentButton}</text>
      </g>
    </svg>
  );
}

function Responsive({ phone, wide }: { phone: ReactNode; wide: ReactNode }) {
  return (
    <>
      <div className="mx-auto max-w-[420px] sm:hidden">{phone}</div>
      <div className="hidden sm:block">{wide}</div>
    </>
  );
}

export function ServiceArt({ slug, locale }: { slug: ServiceSlug; locale: Locale }) {
  switch (slug) {
    case "data-warehouse":
      return <Responsive phone={<WarehouseScreenPhone locale={locale} />} wide={<WarehouseScreen locale={locale} />} />;
    case "software-development":
      return <Responsive phone={<SoftwareScreenPhone locale={locale} />} wide={<SoftwareScreen locale={locale} />} />;
    case "ai":
      return <Responsive phone={<AiArtPhone locale={locale} />} wide={<AiArt locale={locale} />} />;
    case "salesforce":
      return <Responsive phone={<SalesforceArtPhone locale={locale} />} wide={<SalesforceArt locale={locale} />} />;
  }
}
