import type { CSSProperties } from "react";
import type { Locale } from "@/lib/site";

/**
 * Product screens for the service pages. They are designed mock-ups with
 * invented data for the fictional "Muster AG", drawn as SVG so the text stays
 * sharp and scales with the layout.
 */

const green = "#00cc66";
const bright = "#00ff88";
const line = "#1f1f1f";
const edge = "#3a3a3a";
const mist = "#8f8f8f";
const paper = "#ededed";

const delay = (seconds: number): CSSProperties => ({ animationDelay: `${seconds}s` });

function Chrome({ url, id }: { url: string; id: string }) {
  return (
    <>
      <defs>
        <radialGradient id={`${id}-glow`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor={bright} stopOpacity="0.3" />
          <stop offset="100%" stopColor={green} stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${id}-bar`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={bright} stopOpacity="0.95" />
          <stop offset="100%" stopColor={green} stopOpacity="0.35" />
        </linearGradient>
        <clipPath id={`${id}-clip`}>
          <rect x="12" y="12" width="576" height="396" rx="12" />
        </clipPath>
      </defs>
      <ellipse cx="300" cy="412" rx="260" ry="20" fill={`url(#${id}-glow)`} />
      <rect x="12" y="12" width="576" height="396" rx="12" fill="#070707" stroke={edge} />
      <path d="M12 40 H588" stroke={line} />
      <circle cx="30" cy="26" r="3.5" fill={edge} />
      <circle cx="42" cy="26" r="3.5" fill={edge} />
      <circle cx="54" cy="26" r="3.5" fill={edge} />
      <rect x="210" y="18" width="180" height="16" rx="8" fill="#0f0f0f" stroke={line} />
      <circle cx="222" cy="26" r="2.5" fill={bright} />
      <text x="230" y="29.5" fontSize="8.5" fill={mist}>{url}</text>
    </>
  );
}

/* ------------------------------------------------------------------ */
/* Software: a course management application                           */
/* ------------------------------------------------------------------ */

const softwareCopy = {
  de: {
    url: "campus.muster-ag.ch/kurse",
    nav: ["Übersicht", "Kurse", "Teilnehmende", "Termine", "Dokumente", "Auswertung"],
    title: "Kurse",
    subtitle: "42 aktive Kurse · 1 084 Teilnehmende",
    search: "Suchen",
    create: "Neuer Kurs",
    kpis: [
      { label: "Aktive Kurse", value: "42", delta: "+3 diesen Monat" },
      { label: "Teilnehmende", value: "1 084", delta: "+56 seit Januar" },
      { label: "Auslastung", value: "87 %", delta: "Ziel 85 %" },
    ],
    columns: ["Kurs", "Leitung", "Start", "Plätze", "Status"],
    rows: [
      { name: "ICT-Grundlagen", lead: "M. Keller", start: "12.01.", taken: 14, total: 16, status: "Läuft", tone: "live" },
      { name: "Bewerbungstraining", lead: "S. Meier", start: "19.01.", taken: 12, total: 12, status: "Voll", tone: "full" },
      { name: "Deutsch B1", lead: "A. Rossi", start: "02.02.", taken: 9, total: 14, status: "Geplant", tone: "plan" },
      { name: "Projektmanagement", lead: "L. Weber", start: "09.02.", taken: 6, total: 12, status: "Geplant", tone: "plan" },
      { name: "Web-Entwicklung", lead: "D. Frei", start: "16.02.", taken: 15, total: 16, status: "Läuft", tone: "live" },
    ],
    toastTitle: "Bestätigung erstellt",
    toastText: "14 Teilnahmebestätigungen als PDF",
    user: "S. Meier",
  },
  en: {
    url: "campus.muster-ag.ch/courses",
    nav: ["Overview", "Courses", "Participants", "Schedule", "Documents", "Reports"],
    title: "Courses",
    subtitle: "42 active courses · 1,084 participants",
    search: "Search",
    create: "New course",
    kpis: [
      { label: "Active courses", value: "42", delta: "+3 this month" },
      { label: "Participants", value: "1,084", delta: "+56 new" },
      { label: "Capacity used", value: "87%", delta: "Target 85%" },
    ],
    columns: ["Course", "Lead", "Start", "Seats", "Status"],
    rows: [
      { name: "ICT basics", lead: "M. Keller", start: "12 Jan", taken: 14, total: 16, status: "Running", tone: "live" },
      { name: "Application training", lead: "S. Meier", start: "19 Jan", taken: 12, total: 12, status: "Full", tone: "full" },
      { name: "German B1", lead: "A. Rossi", start: "2 Feb", taken: 9, total: 14, status: "Planned", tone: "plan" },
      { name: "Project management", lead: "L. Weber", start: "9 Feb", taken: 6, total: 12, status: "Planned", tone: "plan" },
      { name: "Web development", lead: "D. Frei", start: "16 Feb", taken: 15, total: 16, status: "Running", tone: "live" },
    ],
    toastTitle: "Confirmations created",
    toastText: "14 attendance confirmations as PDF",
    user: "S. Meier",
  },
} as const;

export function SoftwareScreen({ locale }: { locale: Locale }) {
  const id = "screen-software";
  const copy = softwareCopy[locale];
  const columnX = [158, 300, 378, 428, 512];

  return (
    <svg viewBox="0 0 600 424" className="art block h-auto w-full" fill="none" aria-hidden="true">
      <g className="art-float">
        <Chrome url={copy.url} id={id} />

        <path d="M140 40 V408" stroke={line} />
        <rect x="26" y="54" width="18" height="18" rx="5" fill={green} />
        <path d="M31 63 L34 66 L39.5 60" stroke="#030303" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <text x="52" y="67.5" fontSize="12.5" fill={paper} fontWeight="600">Campus</text>
        {copy.nav.map((item, index) => {
          const y = 96 + index * 26;
          const active = index === 1;
          return (
            <g key={item}>
              {active && <rect x="20" y={y - 13} width="112" height="22" rx="6" fill="rgba(0,204,102,0.16)" />}
              <rect x="28" y={y - 6} width="8" height="8" rx="2" fill={active ? bright : edge} />
              <text x="44" y={y + 2} fontSize="10.5" fill={active ? bright : "#b5b5b5"}>{item}</text>
            </g>
          );
        })}
        <path d="M20 372 H132" stroke={line} />
        <circle cx="34" cy="390" r="8" fill="#1a1a1a" stroke={edge} />
        <text x="48" y="393.5" fontSize="10" fill="#b5b5b5">{copy.user}</text>

        <text x="158" y="68" fontSize="17" fill={paper}>{copy.title}</text>
        <text x="158" y="82" fontSize="9" fill={mist}>{copy.subtitle}</text>
        <rect x="392" y="54" width="92" height="24" rx="6" fill="#0f0f0f" stroke={line} />
        <circle cx="405" cy="65.5" r="3.5" stroke={mist} />
        <path d="M407.5 68.5 L410 71" stroke={mist} strokeLinecap="round" />
        <text x="416" y="69.5" fontSize="9.5" fill={mist}>{copy.search}</text>
        <g className="art-press">
          <rect x="492" y="54" width="82" height="24" rx="6" fill={green} />
          <text x="533" y="69.5" fontSize="10" fill="#030303" fontWeight="600" textAnchor="middle">{copy.create}</text>
        </g>

        {copy.kpis.map((kpi, index) => {
          const x = 158 + index * 142;
          return (
            <g key={kpi.label}>
              <rect x={x} y="96" width="132" height="54" rx="8" fill="#0c0c0c" stroke={index === 2 ? green : line} />
              <text x={x + 12} y="113" fontSize="9" fill={mist}>{kpi.label}</text>
              <text x={x + 12} y="134" fontSize="18" fill={paper}>{kpi.value}</text>
              <text x={x + 120} y="134" fontSize="8.5" fill={bright} textAnchor="end">{kpi.delta}</text>
            </g>
          );
        })}

        {copy.columns.map((column, index) => (
          <text key={column} x={columnX[index]} y="176" fontSize="8.5" fill={mist}>{column.toUpperCase()}</text>
        ))}
        <path d="M158 184 H574" stroke={edge} />

        {copy.rows.map((row, index) => {
          const y = 206 + index * 30;
          const share = row.taken / row.total;
          const tone =
            row.tone === "live"
              ? { fill: "rgba(0,204,102,0.16)", stroke: green, text: bright }
              : row.tone === "full"
                ? { fill: "#1a1a1a", stroke: edge, text: paper }
                : { fill: "none", stroke: edge, text: "#b5b5b5" };
          return (
            <g key={row.name}>
              {index === 0 && <rect x="150" y={y - 17} width="432" height="28" rx="6" fill="rgba(0,204,102,0.07)" />}
              <text x={columnX[0]} y={y} fontSize="10.5" fill={paper}>{row.name}</text>
              <text x={columnX[1]} y={y} fontSize="10" fill="#b5b5b5">{row.lead}</text>
              <text x={columnX[2]} y={y} fontSize="10" fill="#b5b5b5">{row.start}</text>
              <rect x={columnX[3]} y={y - 7} width="40" height="5" rx="2.5" fill="#1c1c1c" />
              <rect x={columnX[3]} y={y - 7} width={40 * share} height="5" rx="2.5" fill={share >= 1 ? paper : green} />
              <text x={columnX[3] + 46} y={y} fontSize="9" fill={mist}>{row.taken}/{row.total}</text>
              <rect x={columnX[4]} y={y - 12} width="56" height="17" rx="8.5" fill={tone.fill} stroke={tone.stroke} />
              {row.tone === "live" && <circle cx={columnX[4] + 10} cy={y - 3.5} r="2.5" fill={bright} className="art-pulse" style={delay(index * 0.4)} />}
              <text x={columnX[4] + (row.tone === "live" ? 33 : 28)} y={y} fontSize="9" fill={tone.text} textAnchor="middle">{row.status}</text>
              <path d={`M158 ${y + 12} H574`} stroke={line} />
            </g>
          );
        })}

        <g className="art-build" style={delay(0.6)}>
          <rect x="378" y="352" width="196" height="44" rx="9" fill="#0d0d0d" stroke={green} />
          <circle cx="398" cy="374" r="9" fill="rgba(0,204,102,0.18)" stroke={green} />
          <path d="M394 374 L397 377 L402.5 371" stroke={bright} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          <text x="414" y="371" fontSize="10.5" fill={paper}>{copy.toastTitle}</text>
          <text x="414" y="384.5" fontSize="9" fill={mist}>{copy.toastText}</text>
        </g>

        <path
          className="art-cursor-screen"
          d="M0 0 L0 15 L4 11.4 L6.7 17.4 L9.2 16.3 L6.5 10.4 L11.8 10.4 Z"
          fill={paper}
          stroke="#030303"
          strokeWidth="0.9"
        />
      </g>
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* Data warehouse: the dashboard everyone opens, with an AI assistant  */
/* ------------------------------------------------------------------ */

const warehouseCopy = {
  de: {
    url: "bi.muster-ag.ch/umsatz",
    title: "Umsatz-Cockpit",
    filters: ["2026", "Alle Regionen"],
    updated: "Stand heute, 06:00",
    kpis: [
      { label: "Umsatz laufendes Jahr", value: "CHF 4,31 Mio", delta: "+8,2 %" },
      { label: "Marge", value: "31,4 %", delta: "+1,1 Pkt." },
      { label: "Offene Aufträge", value: "CHF 612k", delta: "38 Aufträge" },
      { label: "Aktive Kunden", value: "1 284", delta: "+41" },
    ],
    chart: "Umsatz pro Monat",
    actual: "Ist",
    plan: "Plan",
    months: ["J", "F", "M", "A", "M", "J", "J", "A", "S", "O", "N", "D"],
    sources: "Datenquellen",
    sourceRows: [
      { name: "ERP", time: "03:12" },
      { name: "CRM", time: "03:14" },
      { name: "Buchhaltung", time: "03:20" },
      { name: "Excel-Uploads", time: "05:45" },
    ],
    checks: "128 Prüfungen bestanden",
    assistant: "KI-Assistent",
    question: "Warum ist die Marge im Mai gesunken?",
    answer: ["Höhere Rabatte in der Region Ost (+3,1 Punkte).", "Betroffen sind 4 Grossaufträge."],
    source: "Quelle: Auftragsdaten ERP",
  },
  en: {
    url: "bi.muster-ag.ch/revenue",
    title: "Revenue cockpit",
    filters: ["2026", "All regions"],
    updated: "As of today, 06:00",
    kpis: [
      { label: "Revenue year to date", value: "CHF 4.31m", delta: "+8.2%" },
      { label: "Margin", value: "31.4%", delta: "+1.1 pts" },
      { label: "Open orders", value: "CHF 612k", delta: "38 orders" },
      { label: "Active customers", value: "1,284", delta: "+41" },
    ],
    chart: "Revenue per month",
    actual: "Actual",
    plan: "Plan",
    months: ["J", "F", "M", "A", "M", "J", "J", "A", "S", "O", "N", "D"],
    sources: "Data sources",
    sourceRows: [
      { name: "ERP", time: "03:12" },
      { name: "CRM", time: "03:14" },
      { name: "Accounting", time: "03:20" },
      { name: "Excel uploads", time: "05:45" },
    ],
    checks: "128 checks passed",
    assistant: "AI assistant",
    question: "Why did the margin drop in May?",
    answer: ["Higher discounts in the East region (+3.1 points).", "4 large orders are affected."],
    source: "Source: ERP order data",
  },
} as const;

const monthValues = [52, 58, 55, 66, 49, 71, 68, 62, 78, 83, 80, 92];
const planValues = [50, 54, 58, 61, 64, 66, 68, 70, 74, 78, 82, 86];

export function WarehouseScreen({ locale }: { locale: Locale }) {
  const id = "screen-warehouse";
  const copy = warehouseCopy[locale];
  const chart = { x: 78, y: 176, width: 346, height: 122 };
  const step = (chart.width - 24) / 12;
  const barX = (index: number) => chart.x + 14 + index * step;
  const scale = (value: number) => chart.y + chart.height - 20 - (value / 100) * (chart.height - 44);
  const planPath = planValues
    .map((value, index) => `${index === 0 ? "M" : "L"}${(barX(index) + 7).toFixed(1)} ${scale(value).toFixed(1)}`)
    .join(" ");

  return (
    <svg viewBox="0 0 600 424" className="art block h-auto w-full" fill="none" aria-hidden="true">
      <g className="art-float">
        <Chrome url={copy.url} id={id} />

        <path d="M52 40 V408" stroke={line} />
        <rect x="23" y="54" width="18" height="18" rx="5" fill={green} />
        {[92, 122, 152, 182].map((y, index) => (
          <rect key={y} x="24" y={y} width="16" height="16" rx="4" fill={index === 0 ? "rgba(0,204,102,0.2)" : "none"} stroke={index === 0 ? green : edge} />
        ))}

        <text x="68" y="68" fontSize="16" fill={paper}>{copy.title}</text>
        <circle cx="72" cy="80.5" r="2.5" fill={bright} className="art-pulse" />
        <text x="80" y="83.5" fontSize="9" fill={mist}>{copy.updated}</text>
        <rect x="430" y="54" width="46" height="22" rx="11" fill="#0f0f0f" stroke={line} />
        <text x="453" y="68.5" fontSize="9.5" fill={paper} textAnchor="middle">{copy.filters[0]}</text>
        <rect x="482" y="54" width="92" height="22" rx="11" fill="#0f0f0f" stroke={line} />
        <text x="528" y="68.5" fontSize="9.5" fill={paper} textAnchor="middle">{copy.filters[1]}</text>

        {copy.kpis.map((kpi, index) => {
          const x = 68 + index * 128;
          return (
            <g key={kpi.label}>
              <rect x={x} y="96" width="122" height="58" rx="8" fill="#0c0c0c" stroke={index === 0 ? green : line} />
              <text x={x + 11} y="113" fontSize="8.5" fill={mist}>{kpi.label}</text>
              <text x={x + 11} y="134" fontSize={index === 0 ? 16 : 15} fill={paper}>{kpi.value}</text>
              <text x={x + 11} y="147" fontSize="8.5" fill={bright}>{kpi.delta}</text>
            </g>
          );
        })}

        <rect x="68" y="164" width="366" height="148" rx="8" fill="#0c0c0c" stroke={line} />
        <text x="80" y="182" fontSize="10" fill={paper}>{copy.chart}</text>
        <rect x="346" y="175" width="8" height="8" rx="2" fill={green} />
        <text x="358" y="182.5" fontSize="8.5" fill={mist}>{copy.actual}</text>
        <path d="M384 179 H398" stroke={paper} strokeDasharray="3 3" />
        <text x="402" y="182.5" fontSize="8.5" fill={mist}>{copy.plan}</text>
        {[0, 1, 2].map((index) => (
          <path key={index} d={`M80 ${206 + index * 28} H424`} stroke="#161616" />
        ))}
        {monthValues.map((value, index) => {
          const top = scale(value);
          const bottom = chart.y + chart.height - 20;
          return (
            <g key={index}>
              <rect
                x={barX(index)}
                y={top}
                width="14"
                height={bottom - top}
                rx="2"
                fill={index === 4 ? "#6a6a6a" : `url(#${id}-bar)`}
                opacity={index === 11 ? 1 : 0.85}
              />
              <text x={barX(index) + 7} y={bottom + 12} fontSize="8" fill={index === 4 ? paper : mist} textAnchor="middle">
                {copy.months[index]}
              </text>
            </g>
          );
        })}
        <path d={planPath} stroke={paper} strokeOpacity="0.7" strokeDasharray="3 3" />
        <circle cx={barX(4) + 7} cy={scale(monthValues[4]) - 8} r="4" stroke={bright} className="art-ring" />
        <circle cx={barX(4) + 7} cy={scale(monthValues[4]) - 8} r="2.5" fill={bright} />

        <rect x="444" y="164" width="130" height="148" rx="8" fill="#0c0c0c" stroke={line} />
        <text x="456" y="182" fontSize="10" fill={paper}>{copy.sources}</text>
        {copy.sourceRows.map((row, index) => {
          const y = 204 + index * 22;
          return (
            <g key={row.name}>
              <circle cx="461" cy={y - 3} r="5" fill="rgba(0,204,102,0.18)" />
              <path d={`M458.5 ${y - 3} L460.5 ${y - 1} L464 ${y - 5.5}`} stroke={bright} strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
              <text x="472" y={y} fontSize="9.5" fill="#cfcfcf">{row.name}</text>
              <text x="564" y={y} fontSize="8.5" fill={mist} textAnchor="end">{row.time}</text>
            </g>
          );
        })}
        <path d="M456 284 H562" stroke={line} />
        <text x="456" y="300" fontSize="8.5" fill={bright}>{copy.checks}</text>

        <rect x="68" y="322" width="506" height="74" rx="8" fill="#050505" stroke={green} strokeOpacity="0.8" />
        <path d="M86 334 L88.6 341.4 L96 344 L88.6 346.6 L86 354 L83.4 346.6 L76 344 L83.4 341.4 Z" fill={bright} className="art-pulse" />
        <text x="104" y="347.5" fontSize="10" fill={mist}>{copy.assistant}</text>
        <g className="art-build" style={delay(0.2)}>
          <rect x="176" y="332" width="212" height="22" rx="11" fill="#151515" stroke={line} />
          <text x="188" y="346.5" fontSize="9.5" fill={paper}>{copy.question}</text>
        </g>
        <g className="art-build" style={delay(0.9)}>
          <text x="104" y="371" fontSize="10.5" fill={paper}>{copy.answer[0]}</text>
          <text x="104" y="385.5" fontSize="10.5" fill="#b5b5b5">{copy.answer[1]}</text>
          <rect x="446" y="366" width="116" height="20" rx="10" fill="rgba(0,204,102,0.12)" stroke={green} strokeOpacity="0.6" />
          <text x="504" y="379.5" fontSize="8.5" fill={bright} textAnchor="middle">{copy.source}</text>
        </g>
      </g>
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* Phone variants: the same products as they look on a phone           */
/* ------------------------------------------------------------------ */

function PhoneFrame({ id }: { id: string }) {
  return (
    <>
      <defs>
        <radialGradient id={`${id}-glow`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor={bright} stopOpacity="0.3" />
          <stop offset="100%" stopColor={green} stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${id}-bar`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={bright} stopOpacity="0.95" />
          <stop offset="100%" stopColor={green} stopOpacity="0.35" />
        </linearGradient>
      </defs>
      <ellipse cx="180" cy="424" rx="160" ry="14" fill={`url(#${id}-glow)`} />
      <rect x="4" y="4" width="352" height="414" rx="18" fill="#070707" stroke={edge} />
    </>
  );
}

export function SoftwareScreenPhone({ locale }: { locale: Locale }) {
  const id = "phone-software";
  const copy = softwareCopy[locale];
  const kpis = [copy.kpis[0], copy.kpis[1]];

  return (
    <svg viewBox="0 0 360 436" className="art block h-auto w-full" fill="none" aria-hidden="true">
      <PhoneFrame id={id} />
      <rect x="20" y="22" width="20" height="20" rx="6" fill={green} />
      <path d="M25.5 32 L29 35.5 L35 28.5" stroke="#030303" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
      <text x="48" y="37" fontSize="14" fill={paper} fontWeight="600">Campus</text>
      <circle cx="328" cy="32" r="11" fill="#1a1a1a" stroke={edge} />
      <path d="M4 56 H356" stroke={line} />

      <text x="20" y="84" fontSize="20" fill={paper}>{copy.title}</text>
      <text x="20" y="101" fontSize="10.5" fill={mist}>{copy.subtitle}</text>

      {kpis.map((kpi, index) => {
        const x = 20 + index * 164;
        return (
          <g key={kpi.label}>
            <rect x={x} y="114" width="156" height="56" rx="10" fill="#0c0c0c" stroke={index === 0 ? green : line} />
            <text x={x + 12} y="132" fontSize="10" fill={mist}>{kpi.label}</text>
            <text x={x + 12} y="157" fontSize="20" fill={paper}>{kpi.value}</text>
            <text x={x + 144} y="157" fontSize="9.5" fill={bright} textAnchor="end">{kpi.delta}</text>
          </g>
        );
      })}

      {copy.rows.slice(0, 3).map((row, index) => {
        const y = 182 + index * 62;
        const share = row.taken / row.total;
        const live = row.tone === "live";
        return (
          <g key={row.name} className="art-build" style={delay(index * 0.25)}>
            <rect x="20" y={y} width="320" height="54" rx="10" fill={index === 0 ? "rgba(0,204,102,0.07)" : "#0c0c0c"} stroke={index === 0 ? green : line} strokeOpacity={index === 0 ? 0.6 : 1} />
            <text x="34" y={y + 23} fontSize="13.5" fill={paper}>{row.name}</text>
            <text x="34" y={y + 41} fontSize="10.5" fill={mist}>{row.lead} · {row.start}</text>
            <rect x="258" y={y + 10} width="70" height="20" rx="10" fill={live ? "rgba(0,204,102,0.16)" : row.tone === "full" ? "#1a1a1a" : "none"} stroke={live ? green : edge} />
            {live && <circle cx="270" cy={y + 20} r="2.8" fill={bright} className="art-pulse" />}
            <text x={live ? 297 : 293} y={y + 24} fontSize="10" fill={live ? bright : paper} textAnchor="middle">{row.status}</text>
            <rect x="258" y={y + 38} width="42" height="5" rx="2.5" fill="#1c1c1c" />
            <rect x="258" y={y + 38} width={42 * share} height="5" rx="2.5" fill={share >= 1 ? paper : green} />
            <text x="328" y={y + 44} fontSize="9.5" fill={mist} textAnchor="end">{row.taken}/{row.total}</text>
          </g>
        );
      })}

      <g className="art-press">
        <rect x="20" y="370" width="320" height="34" rx="9" fill={green} />
        <text x="180" y="392" fontSize="13" fill="#030303" fontWeight="600" textAnchor="middle">{copy.create}</text>
      </g>
    </svg>
  );
}

export function WarehouseScreenPhone({ locale }: { locale: Locale }) {
  const id = "phone-warehouse";
  const copy = warehouseCopy[locale];
  const chart = { x: 20, bottom: 268, top: 196 };
  const barX = (index: number) => chart.x + 16 + index * 25;
  const scale = (value: number) => chart.bottom - (value / 100) * (chart.bottom - chart.top);
  const planPath = planValues
    .map((value, index) => `${index === 0 ? "M" : "L"}${barX(index) + 8} ${scale(value).toFixed(1)}`)
    .join(" ");

  return (
    <svg viewBox="0 0 360 436" className="art block h-auto w-full" fill="none" aria-hidden="true">
      <PhoneFrame id={id} />
      <text x="20" y="36" fontSize="16" fill={paper}>{copy.title}</text>
      <circle cx="24" cy="49.5" r="2.8" fill={bright} className="art-pulse" />
      <text x="33" y="53" fontSize="10" fill={mist}>{copy.updated}</text>
      <rect x="290" y="20" width="50" height="24" rx="12" fill="#0f0f0f" stroke={line} />
      <text x="315" y="36" fontSize="10.5" fill={paper} textAnchor="middle">{copy.filters[0]}</text>

      <rect x="20" y="66" width="320" height="68" rx="10" fill="#0c0c0c" stroke={green} />
      <text x="34" y="86" fontSize="10.5" fill={mist}>{copy.kpis[0].label}</text>
      <text x="34" y="119" fontSize="26" fill={paper}>{copy.kpis[0].value}</text>
      <text x="326" y="119" fontSize="13" fill={bright} textAnchor="end">{copy.kpis[0].delta}</text>

      <rect x="20" y="144" width="320" height="146" rx="10" fill="#0c0c0c" stroke={line} />
      <text x="34" y="165" fontSize="11" fill={paper}>{copy.chart}</text>
      <rect x="236" y="157" width="8" height="8" rx="2" fill={green} />
      <text x="248" y="165" fontSize="9.5" fill={mist}>{copy.actual}</text>
      <path d="M290 161 H304" stroke={paper} strokeDasharray="3 3" />
      <text x="308" y="165" fontSize="9.5" fill={mist}>{copy.plan}</text>
      {monthValues.map((value, index) => (
        <g key={index}>
          <rect x={barX(index)} y={scale(value)} width="16" height={chart.bottom - scale(value)} rx="2" fill={index === 4 ? "#6a6a6a" : `url(#${id}-bar)`} />
          <text x={barX(index) + 8} y={chart.bottom + 13} fontSize="9" fill={index === 4 ? paper : mist} textAnchor="middle">{copy.months[index]}</text>
        </g>
      ))}
      <path d={planPath} stroke={paper} strokeOpacity="0.7" strokeDasharray="3 3" />
      <circle cx={barX(4) + 8} cy={scale(monthValues[4]) - 9} r="4" stroke={bright} className="art-ring" />
      <circle cx={barX(4) + 8} cy={scale(monthValues[4]) - 9} r="2.8" fill={bright} />

      <rect x="20" y="300" width="320" height="104" rx="10" fill="#050505" stroke={green} strokeOpacity="0.8" />
      <path d="M38 312 L40.6 319.4 L48 322 L40.6 324.6 L38 332 L35.4 324.6 L28 322 L35.4 319.4 Z" fill={bright} className="art-pulse" />
      <text x="56" y="326" fontSize="11" fill={mist}>{copy.assistant}</text>
      <g className="art-build" style={delay(0.2)}>
        <rect x="34" y="338" width="250" height="22" rx="11" fill="#151515" stroke={line} />
        <text x="46" y="353" fontSize="10.5" fill={paper}>{copy.question}</text>
      </g>
      <g className="art-build" style={delay(0.9)}>
        <text x="34" y="378" fontSize="11.5" fill={paper}>{copy.answer[0]}</text>
        <text x="34" y="394" fontSize="11.5" fill="#b5b5b5">{copy.answer[1]}</text>
      </g>
    </svg>
  );
}
