import { useMemo, type ReactNode } from "react";

/* ───────── MASTER SWITCH ─────────
   Set ENABLED to false to remove all Christmas effects instantly.
   It also switches itself off automatically after 5 Jan. */
const ENABLED = true;

function inSeason() {
  const d = new Date();
  const m = d.getMonth();
  const day = d.getDate();
  return (m === 10 && day >= 20) || m === 11 || (m === 0 && day <= 5);
}
export const christmasOn = () => ENABLED && inSeason();

const rand = (i: number, k: number) => {
  const x = Math.sin(i * 12.9898 + k * 78.233) * 43758.5453;
  return x - Math.floor(x);
};

/* ───────── Santa cap ───────── */
export function SantaCap({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      <path
        d="M10 44 C12 24 26 10 44 10 C50 10 55 14 57 20 C50 18 44 22 42 28 C40 34 44 40 52 44 Z"
        fill="#dc2626"
      />
      <rect x="4" y="40" width="52" height="14" rx="7" fill="#ffffff" />
      <circle cx="57" cy="20" r="6" fill="#ffffff" />
    </svg>
  );
}

/* Wrap any text/logo to put a Santa cap on its top-left corner */
export function WithSantaCap({
  children,
  size = "md",
}: {
  children: ReactNode;
  size?: "md" | "lg";
}) {
  if (!christmasOn()) return <>{children}</>;
  const cap =
    size === "lg"
      ? "-top-9 -left-7 w-16 h-16"
      : "-top-6 -left-5 w-11 h-11";
  return (
    <span className="relative inline-block">
      {children}
      <SantaCap
        className={`absolute ${cap} z-20 -rotate-12 pointer-events-none drop-shadow-md`}
      />
    </span>
  );
}

/* ───────── Christmas tree ───────── */
function Tree({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 60 90" className={className} aria-hidden="true">
      <rect x="26" y="76" width="8" height="12" fill="#7c4a1e" />
      <polygon points="30,46 0,80 60,80" fill="#166534" />
      <polygon points="30,28 4,60 56,60" fill="#15803d" />
      <polygon points="30,10 8,40 52,40" fill="#16a34a" />
      <polygon
        points="30,0 32.5,6.5 39,6.5 34,10.5 36,17 30,13 24,17 26,10.5 21,6.5 27.5,6.5"
        fill="#facc15"
      />
      <circle cx="24" cy="38" r="2.5" fill="#ef4444" />
      <circle cx="37" cy="30" r="2.5" fill="#facc15" />
      <circle cx="18" cy="58" r="2.5" fill="#3b82f6" />
      <circle cx="40" cy="56" r="2.5" fill="#ef4444" />
      <circle cx="30" cy="72" r="2.5" fill="#facc15" />
      <circle cx="12" cy="76" r="2.5" fill="#ef4444" />
      <circle cx="48" cy="76" r="2.5" fill="#3b82f6" />
    </svg>
  );
}

/* Row of trees along the bottom of its (relative) parent */
export function ChristmasTrees() {
  if (!christmasOn()) return null;
  // Trees stand in the empty space on both sides of the login card,
  // in FRONT of the background, so none of them hide behind the card.
  const left = ["h-40 hidden xl:block", "h-28", "h-20 hidden sm:block"];
  const right = ["h-20 hidden sm:block", "h-32", "h-44 hidden xl:block"];
  return (
    <div className="absolute bottom-0 inset-x-0 z-20 pointer-events-none">
      <div className="flex items-end justify-between px-2 sm:px-3">
        <div className="flex items-end gap-1">
          {left.map((c, i) => (
            <Tree key={i} className={`w-auto drop-shadow-lg ${c}`} />
          ))}
        </div>
        <div className="flex items-end gap-1">
          {right.map((c, i) => (
            <Tree key={i} className={`w-auto drop-shadow-lg ${c}`} />
          ))}
        </div>
      </div>
      {/* snowy ground */}
      <div className="h-3 bg-white/90 dark:bg-slate-200/30 rounded-t-full blur-[2px]" />
    </div>
  );
}

/* ───────── Snow + twinkling lights (full-screen, click-through) ───────── */
export function ChristmasOverlay() {
  const flakes = useMemo(
    () =>
      Array.from({ length: 45 }, (_, i) => ({
        left: rand(i, 1) * 100,
        size: 3 + rand(i, 2) * 4,
        opacity: 0.4 + rand(i, 3) * 0.5,
        duration: 9 + rand(i, 4) * 11,
        delay: -rand(i, 5) * 20,
        drift: (rand(i, 6) - 0.5) * 120,
      })),
    []
  );
  const colors = ["#ef4444", "#facc15", "#22c55e", "#3b82f6"];

  if (!christmasOn()) return null;

  return (
    <>
      <style>{`
        @keyframes xmas-fall {
          0% { transform: translate3d(0,-10vh,0); }
          100% { transform: translate3d(var(--drift),110vh,0); }
        }
        @keyframes xmas-twinkle {
          0%,100% { opacity: 1; }
          50% { opacity: .25; }
        }
        @media (prefers-reduced-motion: reduce) {
          .xmas-flake { display: none; }
          .xmas-bulb { animation: none !important; }
        }
      `}</style>

      {/* Snow */}
      <div className="fixed inset-0 z-30 pointer-events-none overflow-hidden" aria-hidden="true">
        {flakes.map((f, i) => (
          <span
            key={i}
            className="xmas-flake absolute top-0 rounded-full bg-white"
            style={
              {
                left: `${f.left}%`,
                width: f.size,
                height: f.size,
                opacity: f.opacity,
                boxShadow: "0 0 4px rgba(255,255,255,.8)",
                animation: `xmas-fall ${f.duration}s linear ${f.delay}s infinite`,
                "--drift": `${f.drift}px`,
              } as React.CSSProperties
            }
          />
        ))}
      </div>

      {/* Lights */}
      <div className="fixed top-0 inset-x-0 z-30 pointer-events-none blur-[2.5px] opacity-60" aria-hidden="true">
        <div className="absolute top-1 inset-x-0 h-px bg-slate-500/40" />
        <div className="flex justify-between px-1">
          {Array.from({ length: 36 }, (_, i) => {
            const c = colors[i % colors.length];
            return (
              <span
                key={i}
                className="xmas-bulb block w-2 h-3 rounded-full"
                style={{
                  marginTop: i % 2 ? 6 : 2,
                  background: c,
                  boxShadow: `0 0 8px 2px ${c}`,
                  animation: `xmas-twinkle 1.6s ease-in-out ${i * 0.2}s infinite`,
                }}
              />
            );
          })}
        </div>
      </div>
    </>
  );
}

/* ───────── Small red ribbon bow for a card corner (needs a `relative` parent) ───────── */
export function HollyCorner() {
  if (!christmasOn()) return null;
  return (
    <svg
      viewBox="30 0 56 56"
      aria-hidden="true"
      style={{ marginTop: 0 }}
      className="absolute -top-3 -right-2 w-14 h-14 pointer-events-none drop-shadow"
    >
      {/* ribbon tails */}
      <path d="M54 22 L46 46 L53 42 L57 50 L59 24Z" fill="#dc2626" />
      <path d="M62 22 L70 46 L63 42 L59 50 L58 24Z" fill="#b91c1c" />
      {/* bow loops */}
      <ellipse cx="46" cy="17" rx="11" ry="6" transform="rotate(-22 46 17)" fill="#dc2626" />
      <ellipse cx="70" cy="17" rx="11" ry="6" transform="rotate(22 70 17)" fill="#b91c1c" />
      <circle cx="58" cy="20" r="4.5" fill="#991b1b" />
    </svg>
  );
}

/* ───────── Soft twinkling stars (for the light right-hand panel) ───────── */
export function ChristmasStars() {
  if (!christmasOn()) return null;
  const stars = Array.from({ length: 16 }, (_, i) => ({
    top: 4 + rand(i, 11) * 62,
    left: 3 + rand(i, 12) * 94,
    size: 7 + rand(i, 13) * 8,
    delay: rand(i, 14) * 5,
    dur: 3 + rand(i, 15) * 3,
  }));
  return (
    <>
      <style>{`
        @keyframes xmas-star {
          0%,100% { opacity: .12; transform: scale(.8); }
          50% { opacity: .65; transform: scale(1.1); }
        }
        @media (prefers-reduced-motion: reduce) {
          .xmas-star { animation: none !important; opacity: .35; }
        }
      `}</style>
      <div className="absolute inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
        {stars.map((s, i) => (
          <svg
            key={i}
            viewBox="0 0 24 24"
            className="xmas-star absolute"
            style={{
              top: `${s.top}%`,
              left: `${s.left}%`,
              width: s.size,
              height: s.size,
              animation: `xmas-star ${s.dur}s ease-in-out ${s.delay}s infinite`,
            }}
          >
            <path
              d="M12 0 C13 8 16 11 24 12 C16 13 13 16 12 24 C11 16 8 13 0 12 C8 11 11 8 12 0Z"
              fill="#eab308"
            />
          </svg>
        ))}
      </div>
    </>
  );
}

/* ───────── Santa sleigh drifting across the dark left panel ─────────
   Sits BEHIND the text (z-[1], text is z-10), faint, and rests off-screen between flights. */
export function SantaSleigh() {
  if (!christmasOn()) return null;
  return (
    <>
      <style>{`
        @keyframes xmas-sleigh {
          0%   { left: -220px; transform: translateY(0); }
          25%  { transform: translateY(6px); }
          50%  { transform: translateY(-4px); }
          62%, 100% { left: 100%; transform: translateY(0); }
        }
        @media (prefers-reduced-motion: reduce) {
          .xmas-sleigh { display: none; }
        }
      `}</style>
      <div
        className="xmas-sleigh absolute top-3 z-[1] pointer-events-none opacity-60"
        style={{ left: -220, animation: "xmas-sleigh 48s linear 5s infinite" }}
        aria-hidden="true"
      >
        <svg viewBox="0 0 200 60" className="w-44 h-auto">
          <defs>
            <g id="xmas-deer">
              <ellipse cx="160" cy="34" rx="12" ry="6" fill="#e2e8f0" />
              <circle cx="174" cy="26" r="4" fill="#e2e8f0" />
              <path
                d="M174 22 L172 14 M172 17 L168 15 M176 22 L179 14 M178 17 L182 15"
                stroke="#e2e8f0"
                strokeWidth="1.5"
                fill="none"
                strokeLinecap="round"
              />
              <path
                d="M152 36 L149 47 M157 38 L157 47 M165 38 L168 47 M170 36 L174 46"
                stroke="#e2e8f0"
                strokeWidth="1.8"
                fill="none"
                strokeLinecap="round"
              />
            </g>
          </defs>
          {/* harness */}
          <path d="M96 33 L150 33" stroke="#facc15" strokeWidth="1" fill="none" />
          {/* reindeer */}
          <g transform="translate(-42 2)">
            <use href="#xmas-deer" />
          </g>
          <use href="#xmas-deer" />
          <circle cx="178" cy="27" r="1.6" fill="#ef4444" />
          {/* sleigh */}
          <path d="M40 22 L96 22 C96 36 88 42 74 42 L48 42 C42 42 40 34 40 22Z" fill="#dc2626" />
          <path d="M40 27 L96 27" stroke="#facc15" strokeWidth="1.5" />
          <path d="M34 51 L100 51 C107 51 109 45 104 42" stroke="#facc15" strokeWidth="2.5" fill="none" strokeLinecap="round" />
          <path d="M52 42 L52 51 M84 42 L84 51" stroke="#facc15" strokeWidth="2" />
          {/* gift sack */}
          <path d="M44 22 C44 9 55 7 53 22Z" fill="#a16207" />
          {/* Santa */}
          <path d="M58 22 C58 15 71 15 71 22Z" fill="#b91c1c" />
          <circle cx="65" cy="12" r="4.5" fill="#fde7c8" />
          <path d="M60 11 C61 3 69 2 71 8 L66 11Z" fill="#dc2626" />
          <rect x="60" y="10" width="11" height="2.5" rx="1.2" fill="#fff" />
          <circle cx="71" cy="7" r="1.8" fill="#fff" />
        </svg>
      </div>
    </>
  );
}

/* ───────── Festive button gradient (falls back to the normal blue out of season) ───────── */
export const festiveButtonClasses = () =>
  christmasOn()
    ? "from-red-700 to-emerald-700 hover:from-red-800 hover:to-emerald-800"
    : "from-blue-700 to-blue-600 hover:from-blue-800 hover:to-blue-700";

/* ───────── Gentle snow that stays INSIDE the side nav ─────────
   Put as the first child of the (fixed/relative) sidebar. It sits behind the menu text
   (negative z-index inside the sidebar), never blocks clicks, and clips at the sidebar edge. */
export function SidebarSnow() {
  if (!christmasOn()) return null;
  const flakes = Array.from({ length: 22 }, (_, i) => ({
    left: rand(i, 21) * 100,
    size: 2 + rand(i, 22) * 3,
    opacity: 0.25 + rand(i, 23) * 0.4,
    duration: 12 + rand(i, 24) * 14,
    delay: -rand(i, 25) * 26,
    drift: (rand(i, 26) - 0.5) * 50,
  }));
  return (
    <>
      <style>{`
        @keyframes xmas-side-fall {
          0%   { transform: translate3d(0,-8px,0); }
          100% { transform: translate3d(var(--drift),105vh,0); }
        }
        @media (prefers-reduced-motion: reduce) {
          .xmas-side-flake { display: none; }
        }
      `}</style>
      <div
        className="absolute inset-0 -z-10 overflow-hidden pointer-events-none"
        aria-hidden="true"
      >
        {flakes.map((f, i) => (
          <span
            key={i}
            className="xmas-side-flake absolute top-0 rounded-full bg-white"
            style={
              {
                left: `${f.left}%`,
                width: f.size,
                height: f.size,
                opacity: f.opacity,
                animation: `xmas-side-fall ${f.duration}s linear ${f.delay}s infinite`,
                "--drift": `${f.drift}px`,
              } as React.CSSProperties
            }
          />
        ))}
      </div>
    </>
  );
}
