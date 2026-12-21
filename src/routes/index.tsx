import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useId, useMemo, useRef, useState, type CSSProperties } from "react";
import manuelaPhoto from "../assets/manuela.jpg";

// TODO(Edson): troque "#" pelo link real do formulário do Google quando ele estiver pronto.
const GOOGLE_FORM_URL =
  "https://docs.google.com/forms/d/e/1FAIpQLSdhIG4-lh5q4EFeN1uglqIeOIKoPkOd-zK8IErKi2pt6zMWrg/viewform?usp=publish-editor";
const MAPS_URL =
  "https://www.google.com/maps/dir/?api=1&destination=" +
  encodeURIComponent("Colonial Garden D' Festas e Eventos, Av. Presidente Kennedy, 655, Centro, São Gonçalo/RJ");
// TODO(Edson): quando publicar, inclua o link final do convite no fim desta mensagem.
const WHATSAPP_SHARE_URL =
  "https://wa.me/?text=" +
  encodeURIComponent(
    "Você é nosso convidado para os 15 anos da Manuela Andrade! Sábado, 06/03/2027, às 19h, no Colonial Garden D' Festas e Eventos, em São Gonçalo. Uma noite de neve, música e alegria — espero por você!",
  );
const GOOGLE_CALENDAR_URL =
  "https://calendar.google.com/calendar/render?" +
  new URLSearchParams({
    action: "TEMPLATE",
    text: "15 anos da Manuela Andrade",
    dates: "20270306T220000Z/20270307T020000Z",
    details:
      "Convite para os 15 anos de Manuela Andrade. Dress code: esporte fino. Pedido especial: não usar nenhum tom de azul.",
    location:
      "Colonial Garden D' Festas e Eventos, Av. Presidente Kennedy, 655, Centro, São Gonçalo/RJ",
  }).toString();
const WAZE_URL =
  "https://waze.com/ul?q=" +
  encodeURIComponent("Colonial Garden D' Festas e Eventos, Av. Presidente Kennedy, 655, Centro, São Gonçalo/RJ") +
  "&navigate=yes";
const UBER_URL =
  "https://m.uber.com/ul/?" +
  new URLSearchParams({
    action: "setPickup",
    pickup: "my_location",
    "dropoff[formatted_address]":
      "Colonial Garden D' Festas e Eventos, Av. Presidente Kennedy, 655, Centro, São Gonçalo/RJ",
  }).toString();
const MURAL_FORM_URL =
  "https://docs.google.com/forms/d/e/1FAIpQLSeNrLIPPsiYqxb4aPBzt4ZKD8L7YxJ_WlOcuZT8H7P5UKh5cQ/viewform?usp=publish-editor";
const MUSIC_SRC = "/love-story-piano-cover.mp3";
const PARTY_DATE = new Date("2027-03-06T19:00:00-03:00");

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Manuela Andrade – 15 anos | Convite" },
      {
        name: "description",
        content:
          "Convite digital dos 15 anos de Manuela Andrade — sábado, 6 de março de 2027, às 19h, no Colonial Garden D' Festas e Eventos, Av. Presidente Kennedy, 655, Centro, São Gonçalo/RJ.",
      },
      { property: "og:title", content: "Manuela Andrade – 15 anos" },
      {
        property: "og:description",
        content: "Você é nosso convidado! 06/03/2027, às 19h, Colonial Garden D' Festas e Eventos – Centro, São Gonçalo/RJ.",
      },
      { property: "og:type", content: "website" },
      { property: "og:image", content: "/og-convite-manuela.jpg" },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      {
        property: "og:image:alt",
        content: "Envelope azul com neve e lacre prateado — Manuela Andrade, 15 anos, 06.03.2027.",
      },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Manuela Andrade – 15 anos" },
      {
        name: "twitter:description",
        content: "Você é nosso convidado! 06/03/2027, às 19h, Colonial Garden D' Festas e Eventos – Centro, São Gonçalo/RJ.",
      },
      { name: "twitter:image", content: "/og-convite-manuela.jpg" },
    ],
  }),
  component: Index,
});

/* Neve suave: um pouco mais presente, com brilho discreto. */
function Snowfall({ count = 26 }: { count?: number }) {
  const flakes = useMemo(
    () =>
      Array.from({ length: count }, (_, i) => ({
        id: i,
        left: Math.random() * 100,
        size: 2 + Math.random() * 3.5,
        duration: 14 + Math.random() * 14,
        delay: -Math.random() * 20,
        drift: -14 + Math.random() * 28,
        opacity: 0.35 + Math.random() * 0.45,
      })),
    [count],
  );
  return (
    <div aria-hidden className="snowfall">
      {flakes.map((f) => (
        <span
          key={f.id}
          className="snowflake"
          style={
            {
              left: `${f.left}%`,
              width: f.size,
              height: f.size,
              opacity: f.opacity,
              animationDuration: `${f.duration}s`,
              animationDelay: `${f.delay}s`,
              "--drift": `${f.drift}px`,
            } as CSSProperties
          }
        />
      ))}
      <style>{`
        .snowfall{position:absolute;inset:0;overflow:hidden;pointer-events:none}
        .snowflake{position:absolute;top:-4%;border-radius:9999px;background:#fff;box-shadow:0 0 6px rgb(255 255 255/.8);animation-name:snow-fall;animation-timing-function:linear;animation-iteration-count:infinite;will-change:transform}
        @keyframes snow-fall{0%{transform:translate3d(0,-5vh,0)}100%{transform:translate3d(var(--drift,0),112vh,0)}}
        @media (prefers-reduced-motion: reduce){.snowflake{animation:none;display:none}}
      `}</style>
    </div>
  );
}


/* Logo escolhida (variação 2): M-floco de neve dentro do floco hexagonal maior.
   Ajuste do Edson: traços do M mais grossos, meio que um negrito, sem perder a elegância. */
type LogoTheme = {
  main: string;
  mid: string;
  branch: string;
  accent: string;
  glow: number;
};

const LOGO_THEMES: Record<"dark" | "light" | "silver", LogoTheme> = {
  dark: { main: "#eef4fb", mid: "#c9dcee", branch: "#a9c6e2", accent: "#d7e6f5", glow: 0.24 },
  light: { main: "#1d4a78", mid: "#3d6ea3", branch: "#7fa8cc", accent: "#5d84ad", glow: 0.12 },
  // Logo principal em prata (hero e encerramento), destacando sobre o fundo serenity
  silver: { main: "#f4f7fa", mid: "#c7d0dd", branch: "#8b9db4", accent: "#dde5ee", glow: 0.34 },
};

const logoRound = (v: number) => Math.round(v * 10) / 10;
const logoPolar = (cx: number, cy: number, r: number, deg: number): [number, number] => {
  const rad = (deg * Math.PI) / 180;
  return [cx + r * Math.cos(rad), cy + r * Math.sin(rad)];
};

function LogoLine({
  x1, y1, x2, y2, w, color, opacity,
}: {
  x1: number; y1: number; x2: number; y2: number; w: number; color: string; opacity?: number;
}) {
  return (
    <line
      x1={logoRound(x1)} y1={logoRound(y1)} x2={logoRound(x2)} y2={logoRound(y2)}
      stroke={color} strokeWidth={w} strokeLinecap="round" opacity={opacity}
    />
  );
}

function LogoDiamond({ cx, cy, r, color }: { cx: number; cy: number; r: number; color: string }) {
  const points = [cx, cy - r, cx + r * 0.72, cy, cx, cy + r, cx - r * 0.72, cy]
    .map(logoRound)
    .join(",");
  return <polygon points={points} fill={color} />;
}

function LogoMiniFlake({
  cx, cy, r, color, w = 2.2,
}: {
  cx: number; cy: number; r: number; color: string; w?: number;
}) {
  return (
    <g>
      {Array.from({ length: 6 }, (_, i) => {
        const angle = -90 + i * 60;
        const tip = logoPolar(cx, cy, r, angle);
        const mid = logoPolar(cx, cy, r * 0.58, angle);
        return (
          <g key={i}>
            <LogoLine x1={cx} y1={cy} x2={tip[0]} y2={tip[1]} w={w} color={color} />
            {[-38, 38].map((off) => {
              const end = logoPolar(mid[0], mid[1], r * 0.4, angle + off);
              return (
                <LogoLine
                  key={off} x1={mid[0]} y1={mid[1]} x2={end[0]} y2={end[1]}
                  w={w * 0.85} color={color}
                />
              );
            })}
          </g>
        );
      })}
      <circle cx={cx} cy={cy} r={Math.max(1.8, r * 0.16)} fill={color} />
    </g>
  );
}

function LogoBranch({
  x, y, angle, len, color, w,
}: {
  x: number; y: number; angle: number; len: number; color: string; w: number;
}) {
  const tip = logoPolar(x, y, len, angle);
  return (
    <g>
      <LogoLine x1={x} y1={y} x2={tip[0]} y2={tip[1]} w={w} color={color} />
      {[0.5, 0.78].map((t, idx) => {
        const p = logoPolar(x, y, len * t, angle);
        const sub = len * (idx === 0 ? 0.34 : 0.26);
        return (
          <g key={t}>
            {[-42, 42].map((off) => {
              const end = logoPolar(p[0], p[1], sub, angle + off);
              return (
                <LogoLine
                  key={off} x1={p[0]} y1={p[1]} x2={end[0]} y2={end[1]}
                  w={w * 0.8} color={color}
                />
              );
            })}
          </g>
        );
      })}
      <circle cx={logoRound(tip[0])} cy={logoRound(tip[1])} r={w * 0.75} fill={color} />
    </g>
  );
}

function ManuelaLogo({
  theme = "dark",
  className = "",
}: {
  theme?: "dark" | "light" | "silver";
  className?: string;
}) {
  const t = LOGO_THEMES[theme];
  const gradientId = useId().replace(/[^a-zA-Z0-9_-]/g, "");

  // Geometria interna do M (mesma caixa da prévia de logos), com traço reforçado.
  const x1 = 55;
  const x2 = 205;
  const top = 42;
  const bottom = 174;
  const valleyY = 122;
  const cx = (x1 + x2) / 2;
  const height = bottom - top;
  const mainW = 9.2; // antes: 6.4 — M mais grosso, presença de negrito
  const branchLen = (x2 - x1) * 0.115;
  const branchW = Math.max(2.5, mainW * 0.38);
  const miniR = 15;
  const mPath = `M${x1},${bottom} L${x1},${top} L${cx},${valleyY} L${x2},${top} L${x2},${bottom}`;
  const diagAngleL = (Math.atan2(valleyY - top, cx - x1) * 180) / Math.PI;
  const diagAngleR = (Math.atan2(valleyY - top, cx - x2) * 180) / Math.PI;
  const pendantY = valleyY + miniR * 1.9;

  const hexCx = 150;
  const hexCy = 130;
  const hexR = 112;
  const hexAngles = [-90, -30, 30, 90, 150, 210];

  return (
    <svg
      viewBox="0 0 300 262"
      role="img"
      aria-label="Logo da Manuela: M floco de neve dentro de um floco de neve hexagonal"
      className={className}
    >
      <defs>
        <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={t.main} />
          <stop offset="0.55" stopColor={t.mid} />
          <stop offset="1" stopColor={t.branch} />
        </linearGradient>
      </defs>

      {/* Floco hexagonal maior */}
      {[0.44, 0.68].map((rf, idx) => (
        <polygon
          key={rf}
          points={hexAngles
            .map((a) => logoPolar(hexCx, hexCy, hexR * rf, a).map(logoRound).join(","))
            .join(" ")}
          fill="none"
          stroke={t.branch}
          strokeWidth={idx === 0 ? 1.4 : 1.7}
          opacity={idx === 0 ? 0.4 : 0.6}
        />
      ))}
      {hexAngles.map((a) => {
        const start = logoPolar(hexCx, hexCy, hexR * 0.16, a);
        const tip = logoPolar(hexCx, hexCy, hexR, a);
        const vertex = logoPolar(hexCx, hexCy, hexR * 0.68, a);
        const between = logoPolar(hexCx, hexCy, hexR * 0.9, a + 30);
        return (
          <g key={a}>
            <LogoLine x1={start[0]} y1={start[1]} x2={tip[0]} y2={tip[1]} w={2.2} color={t.branch} opacity={0.9} />
            {([[0.56, 0.19], [0.79, 0.14]] as const).map(([rf, lf]) => {
              const p = logoPolar(hexCx, hexCy, hexR * rf, a);
              return (
                <g key={rf}>
                  {[-40, 40].map((off) => {
                    const end = logoPolar(p[0], p[1], hexR * lf, a + off);
                    return (
                      <LogoLine
                        key={off} x1={p[0]} y1={p[1]} x2={end[0]} y2={end[1]}
                        w={1.8} color={t.branch} opacity={0.9}
                      />
                    );
                  })}
                </g>
              );
            })}
            <LogoDiamond cx={vertex[0]} cy={vertex[1]} r={4.2} color={t.accent} />
            <LogoMiniFlake cx={tip[0]} cy={tip[1]} r={hexR * 0.105} color={t.accent} w={1.8} />
            <circle cx={logoRound(between[0])} cy={logoRound(between[1])} r={2.4} fill={t.accent} opacity={0.8} />
          </g>
        );
      })}

      {/* M-floco central, com traços reforçados */}
      <g transform="translate(59,55) scale(0.7)">
        <path
          d={mPath}
          fill="none"
          stroke={t.branch}
          strokeWidth={mainW * 2.15}
          strokeLinecap="round"
          strokeLinejoin="round"
          opacity={t.glow}
        />
        {[0.2, 0.4, 0.6, 0.8].map((f) => {
          const y = top + f * height;
          return (
            <g key={f}>
              <LogoBranch x={x1} y={y} angle={-138} len={branchLen} color={t.branch} w={branchW} />
              <LogoBranch x={x1} y={y} angle={-42} len={branchLen * 0.88} color={t.branch} w={branchW} />
              <LogoBranch x={x2} y={y} angle={-42} len={branchLen} color={t.branch} w={branchW} />
              <LogoBranch x={x2} y={y} angle={-138} len={branchLen * 0.88} color={t.branch} w={branchW} />
            </g>
          );
        })}
        {[0.26, 0.5, 0.74].map((f, idx) => {
          const len = branchLen * (1 - idx * 0.14);
          const lx = x1 + (cx - x1) * f;
          const rx = x2 + (cx - x2) * f;
          const y = top + (valleyY - top) * f;
          return (
            <g key={f}>
              <LogoBranch x={lx} y={y} angle={diagAngleL - 90} len={len} color={t.branch} w={branchW * 0.92} />
              <LogoBranch x={lx} y={y} angle={diagAngleL + 90} len={len * 0.85} color={t.branch} w={branchW * 0.92} />
              <LogoBranch x={rx} y={y} angle={diagAngleR - 90} len={len * 0.85} color={t.branch} w={branchW * 0.92} />
              <LogoBranch x={rx} y={y} angle={diagAngleR + 90} len={len} color={t.branch} w={branchW * 0.92} />
            </g>
          );
        })}
        <path
          d={mPath}
          fill="none"
          stroke={`url(#${gradientId})`}
          strokeWidth={mainW}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <LogoMiniFlake cx={x1} cy={top} r={miniR} color={t.accent} w={branchW} />
        <LogoMiniFlake cx={x2} cy={top} r={miniR} color={t.accent} w={branchW} />
        <LogoDiamond cx={x1} cy={bottom} r={miniR * 0.58} color={t.accent} />
        <LogoDiamond cx={x2} cy={bottom} r={miniR * 0.58} color={t.accent} />
        <LogoDiamond cx={cx} cy={valleyY} r={miniR * 0.62} color={t.main} />
        <LogoLine
          x1={cx} y1={valleyY + miniR * 0.7} x2={cx} y2={pendantY - miniR * 0.72}
          w={branchW * 0.8} color={t.branch} opacity={0.85}
        />
        <LogoMiniFlake cx={cx} cy={pendantY} r={miniR * 0.78} color={t.accent} w={branchW * 0.92} />
      </g>
    </svg>
  );
}

function useCountdown(target: Date) {
  const calc = () => {
    const diff = Math.max(0, target.getTime() - Date.now());
    return {
      days: Math.floor(diff / 86400000),
      hours: Math.floor(diff / 3600000) % 24,
      minutes: Math.floor(diff / 60000) % 60,
      seconds: Math.floor(diff / 1000) % 60,
      done: diff <= 0,
    };
  };
  const [t, setT] = useState(calc);
  useEffect(() => {
    const id = setInterval(() => setT(calc()), 1000);
    return () => clearInterval(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  return t;
}

function useReveal(open: boolean) {
  useEffect(() => {
    if (!open) return;
    const els = document.querySelectorAll(".reveal");
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) e.target.classList.add("is-visible");
        }),
      { threshold: 0.1 },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [open]);
}

const pad = (n: number) => String(n).padStart(2, "0");

/* Cabeçalho editorial de seção: número, filete, rótulo e título. */
function SectionHead({
  num,
  label,
  title,
  dark = false,
}: {
  num: string;
  label: string;
  title: string;
  dark?: boolean;
}) {
  return (
    <div className="text-center">
      <div className="flex flex-col items-center gap-3">
        <span className="silver-text font-caps text-base font-bold tracking-[0.2em]">
          {num}
        </span>
        <span aria-hidden className="silver-line h-px w-28" />
        <span className={`text-[10px] font-semibold uppercase tracking-[0.35em] ${dark ? "text-white/70" : "text-ink-soft"}`}>
          {label}
        </span>
      </div>
      <h2
        className={`font-caps mt-6 text-center text-[clamp(1.7rem,7vw,2.6rem)] font-semibold uppercase leading-[1.15] tracking-[0.08em] ${
          dark ? "text-white" : "text-navy"
        }`}
      >
        {title}
      </h2>
    </div>
  );
}

function CalendarMarch2027() {
  // Março/2027: dia 1 cai numa segunda-feira; semana começando no domingo => 1 casa vazia.
  const days = Array.from({ length: 31 }, (_, i) => i + 1);
  return (
    <div className="rounded-3xl border border-silver bg-white ring-1 ring-silver-light/70 px-5 py-6 shadow-frost sm:px-8">
      <div className="flex items-baseline justify-center gap-4 text-center">
        <p className="font-caps text-base font-semibold uppercase tracking-[0.3em] text-navy">Março</p>
        <p className="font-caps text-base tracking-[0.3em] text-ink-soft">2027</p>
      </div>
      <div aria-hidden className="silver-line mt-4 h-px" />
      <div className="mt-4 grid grid-cols-7 text-center">
        {["D", "S", "T", "Q", "Q", "S", "S"].map((d, i) => (
          <span key={i} className="pb-2 text-[10px] font-semibold uppercase tracking-[0.25em] text-ink-soft">
            {d}
          </span>
        ))}
        <span />
        {days.map((d) =>
          d === 6 ? (
            <span key={d} className="grid place-items-center py-1" aria-label="Dia da festa">
              <span className="flake-day relative grid h-11 w-11 place-items-center">
                <svg viewBox="0 0 44 44" aria-hidden className="flake-spin absolute inset-0 h-full w-full drop-shadow-[0_4px_10px_rgb(134_168_216/0.55)]">
                  <defs>
                    <linearGradient id="flake-blue" x1="0" y1="0" x2="1" y2="1">
                      <stop offset="0%" stopColor="#93b8dc" />
                      <stop offset="100%" stopColor="#2c4066" />
                    </linearGradient>
                  </defs>
                  <g fill="none" stroke="url(#flake-blue)" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
                    <g transform="rotate(0 22 22)">
                      <path d="M22 22V3.5M22 9.5 16.8 4.6M22 9.5l5.2-4.9M22 15.5l-4-3.8M22 15.5l4-3.8" />
                      <circle cx="22" cy="3.5" r="1.5" fill="#d7dde6" stroke="none" />
                    </g>
                    <g transform="rotate(60 22 22)">
                      <path d="M22 22V3.5M22 9.5 16.8 4.6M22 9.5l5.2-4.9M22 15.5l-4-3.8M22 15.5l4-3.8" />
                      <circle cx="22" cy="3.5" r="1.5" fill="#d7dde6" stroke="none" />
                    </g>
                    <g transform="rotate(120 22 22)">
                      <path d="M22 22V3.5M22 9.5 16.8 4.6M22 9.5l5.2-4.9M22 15.5l-4-3.8M22 15.5l4-3.8" />
                      <circle cx="22" cy="3.5" r="1.5" fill="#d7dde6" stroke="none" />
                    </g>
                    <g transform="rotate(180 22 22)">
                      <path d="M22 22V3.5M22 9.5 16.8 4.6M22 9.5l5.2-4.9M22 15.5l-4-3.8M22 15.5l4-3.8" />
                      <circle cx="22" cy="3.5" r="1.5" fill="#d7dde6" stroke="none" />
                    </g>
                    <g transform="rotate(240 22 22)">
                      <path d="M22 22V3.5M22 9.5 16.8 4.6M22 9.5l5.2-4.9M22 15.5l-4-3.8M22 15.5l4-3.8" />
                      <circle cx="22" cy="3.5" r="1.5" fill="#d7dde6" stroke="none" />
                    </g>
                    <g transform="rotate(300 22 22)">
                      <path d="M22 22V3.5M22 9.5 16.8 4.6M22 9.5l5.2-4.9M22 15.5l-4-3.8M22 15.5l4-3.8" />
                      <circle cx="22" cy="3.5" r="1.5" fill="#d7dde6" stroke="none" />
                    </g>
                  </g>
                  <circle cx="22" cy="22" r="8.6" fill="url(#flake-blue)" stroke="#d7dde6" strokeWidth="1.3" />
                </svg>
                <span className="relative font-caps text-sm font-bold text-white">{d}</span>
              </span>
            </span>
          ) : (
            <span key={d} className="grid h-11 place-items-center text-sm text-ink">
              {d}
            </span>
          ),
        )}
      </div>
      <div aria-hidden className="silver-line mt-2 h-px" />
      <p className="mt-4 text-center text-[11px] font-semibold uppercase tracking-[0.3em] text-ink-soft">
        Sábado · 6 de março · 19h
      </p>
    </div>
  );
}

function Index() {
  const [stage, setStage] = useState<"closed" | "opening" | "open">("closed");
  const [isPlaying, setIsPlaying] = useState(false);
  const countdown = useCountdown(PARTY_DATE);
  const mainRef = useRef<HTMLElement>(null);
  const audioRef = useRef<HTMLAudioElement>(null);
  useReveal(stage === "open");

  useEffect(() => {
    document.body.style.overflow = stage === "open" ? "" : "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, [stage]);

  const playMusic = () => {
    audioRef.current?.play().catch(() => {
      // Se o navegador bloquear, o botão flutuante "Tocar música" resolve.
    });
  };

  const toggleMusic = () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (audio.paused) playMusic();
    else audio.pause();
  };

  const openInvite = () => {
    if (stage !== "closed") return;
    playMusic();
    setStage("opening");
    window.setTimeout(() => {
      setStage("open");
      mainRef.current?.scrollIntoView({ behavior: "smooth" });
    }, 1700);
  };

  const gifts = ["Maquiagem", "Bolsas e acessórios", "Livros e papelaria", "Pix (a definir)"];

  const btnDark =
    "inline-block rounded-full border border-silver/70 bg-navy px-8 py-4 text-[11px] font-semibold uppercase tracking-[0.3em] text-white shadow-frost transition duration-300 hover:-translate-y-0.5 hover:bg-navy-soft hover:shadow-lg active:scale-[0.98]";
  return (
    <div className="relative min-h-screen overflow-x-clip bg-ivory font-sans text-ink">
      {/* ---------- Envelope ---------- */}
      {stage !== "open" && (
        <div
          className={`envelope-screen fixed inset-0 z-50 flex flex-col items-center justify-center bg-soft-night px-6 text-center ${
            stage === "opening" ? "is-leaving" : ""
          }`}
          style={stage === "opening" ? { transitionDelay: "1s" } : undefined}
        >
          <Snowfall count={46} />
          <div aria-hidden className="pointer-events-none absolute inset-4 border border-silver-light/50 sm:inset-6" />
          <div className="relative z-10 flex flex-col items-center">
            <p className="text-[10px] font-semibold uppercase tracking-[0.45em] text-ice-soft">
              Você recebeu um convite
            </p>
            <div aria-hidden className="mt-6 silver-line h-px w-20" />
            <h1 className="font-script mt-6 text-[clamp(2.1rem,9vw,3.6rem)] leading-[1.15] text-white">
              Manuela Andrade
            </h1>
            <p className="font-caps mt-3 text-sm uppercase tracking-[0.5em] text-white/85">
              15 anos
            </p>

            <button
              type="button"
              onClick={openInvite}
              aria-label="Toque no envelope para abrir o convite"
              className="relative z-10 mt-12 cursor-pointer touch-manipulation border-0 bg-transparent p-0 [-webkit-tap-highlight-color:transparent]"
            >
              <span className={`envelope envelope-float block ${stage === "opening" ? "is-open" : ""}`}>
                <span className="envelope-back" />
                <span className="envelope-letter flex flex-col items-center justify-center gap-2 px-4">
                  <span className="font-script text-2xl text-navy">Manuela</span>
                  <span aria-hidden className="silver-line h-px w-12" />
                  <span className="text-[10px] font-semibold uppercase tracking-[0.4em] text-ink-soft">
                    06 · 03 · 2027
                  </span>
                </span>
                <span className="envelope-front-wrap">
                  <span className="envelope-front" />
                </span>
                <span className="envelope-flap-wrap">
                  <span className="envelope-flap" />
                </span>
                <span className="envelope-seal">
                  <span aria-hidden className="seal-branches" />
                  <ManuelaLogo className="relative z-10 h-[82%] w-[82%]" />
                  <span aria-hidden className="seal-particles">
                    {Array.from({ length: 16 }, (_, i) => (
                      <i
                        key={i}
                        style={
                          {
                            "--a": `${i * 22.5}deg`,
                            "--d": `${44 + (i % 4) * 13}px`,
                            "--delay": `${(i % 5) * 0.035}s`,
                          } as CSSProperties
                        }
                      />
                    ))}
                  </span>
                </span>
              </span>
            </button>

            <button
              type="button"
              onClick={openInvite}
              aria-label="Toque no envelope para abrir o convite"
              className="relative z-10 mt-12 max-w-[92vw] cursor-pointer rounded-full border border-silver-light/80 px-7 py-4 text-sm font-medium tracking-wide text-white transition duration-300 hover:-translate-y-0.5 hover:bg-white hover:text-navy hover:shadow-lg active:scale-[0.98]"
            >
              Toque no envelope para abrir o convite
            </button>
            <p className="relative z-10 mt-5 text-[11px] font-light tracking-wide text-white/70">
              A música começa ao abrir.
            </p>
          </div>
        </div>
      )}

      {/* ---------- Convite: One-Page editorial ---------- */}
      <main ref={mainRef} className="relative">
        {/* Hero tipográfico */}
        <section className="relative overflow-hidden bg-soft-night px-6 pb-20 pt-14 text-center text-white sm:px-10">
          <Snowfall count={40} />
          <div className="relative z-10 mx-auto max-w-2xl">
            <div className="flex items-center justify-center gap-4 text-[10px] font-semibold uppercase tracking-[0.35em] text-white/70">
              <span>Convite</span><span aria-hidden className="text-silver-light">✦</span>
              <span>06 · 03 · 2027</span>
            </div>
            <div aria-hidden className="silver-line mt-5 h-px" />

            <ManuelaLogo theme="silver" className="mx-auto mt-10 w-[min(168px,44vw)]" />
            <h2 className="font-script text-glow mt-8 text-[clamp(2.6rem,12vw,5rem)] leading-[1.12]">
              Manuela
              <br />
              Andrade
            </h2>
            <div className="mt-8 flex items-center justify-center gap-4">
              <span aria-hidden className="silver-line h-px w-12" />
              <p className="font-caps text-center text-base uppercase tracking-[0.5em] [text-indent:0.5em]">
                Meus 15 anos
              </p>
              <span aria-hidden className="silver-line h-px w-12" />
            </div>
            <p className="mt-7 text-[10px] font-semibold uppercase tracking-[0.45em] [text-indent:0.45em] text-ice-soft">
              Convidamos você
            </p>

            <p className="mx-auto mt-6 max-w-md text-sm font-light leading-[1.9] text-white/85">
              Uma noite de neve, música e alegria. Venha celebrar comigo.
            </p>

            <div aria-hidden className="silver-line mt-12 h-px" />
            <div className="mt-6 grid grid-cols-3 gap-4 text-center">
              <div>
                <p className="text-[9px] font-semibold uppercase tracking-[0.3em] text-white/60">Data</p>
                <p className="font-caps mt-2 text-sm tracking-[0.15em]">06.03.2027</p>
              </div>
              <div>
                <p className="text-[9px] font-semibold uppercase tracking-[0.3em] text-white/60">Horário</p>
                <p className="font-caps mt-2 text-sm tracking-[0.15em]">19h</p>
              </div>
              <div>
                <p className="text-[9px] font-semibold uppercase tracking-[0.3em] text-white/60">Local</p>
                <p className="font-caps mt-2 text-sm tracking-[0.15em]">Colonial Garden</p>
              </div>
            </div>
            <p className="mt-10 text-[10px] font-medium uppercase tracking-[0.3em] text-white/60">
              Música · Love Story – Piano Cover · Andy Morris
            </p>
          </div>
        </section>

        {/* Retrato da debutante */}
        <section className="reveal px-6 py-16 text-center sm:px-10">
          <figure className="mx-auto max-w-[420px]">
            <div className="rounded-[2rem] bg-gradient-to-b from-silver-light via-ice-soft to-silver p-[6px] shadow-[0_30px_60px_-25px_rgba(36,58,94,0.55)]">
              <img
                src={manuelaPhoto}
                alt="Manuela Andrade com vestido azul claro de debutante"
                loading="lazy"
                className="aspect-[2/3] w-full rounded-[calc(2rem-6px)] object-cover object-[50%_22%]"
              />
            </div>
            <figcaption className="mt-6 flex items-center justify-center gap-4">
              <span aria-hidden className="silver-line h-px w-10" />
              <span className="font-caps text-[11px] uppercase tracking-[0.35em] [text-indent:0.35em] text-ink-soft">
                Manuela Andrade · 15 anos
              </span>
              <span aria-hidden className="silver-line h-px w-10" />
            </figcaption>
          </figure>
        </section>

        {/* 01 — Save the Date */}
        <section className="reveal px-6 py-20 text-center sm:px-10">
          <div className="mx-auto max-w-2xl">
            <SectionHead num="01" label="Reserve esta data" title="Save the Date" />
            <div className="mt-10 grid gap-10 sm:grid-cols-2 sm:items-start">
              <CalendarMarch2027 />
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.35em] text-ink-soft">
                  Contagem regressiva
                </p>
                {countdown.done ? (
                  <p className="font-caps mt-4 text-2xl uppercase tracking-[0.1em] text-navy">
                    É hoje. Venha celebrar conosco.
                  </p>
                ) : (
                  <div className="mt-4 grid grid-cols-4 border-y border-silver">
                    {[
                      { v: countdown.days, l: "dias" },
                      { v: countdown.hours, l: "horas" },
                      { v: countdown.minutes, l: "min" },
                      { v: countdown.seconds, l: "seg" },
                    ].map((u, i) => (
                      <div
                        key={u.l}
                        className={`py-4 text-center ${i > 0 ? "border-l border-silver/70" : ""}`}
                      >
                        <p
                          key={u.l === "seg" ? u.v : undefined}
                          className={`font-caps text-[clamp(1.3rem,6vw,2rem)] font-semibold text-navy ${
                            u.l === "seg" ? "tick-pop" : ""
                          }`}
                        >
                          {pad(u.v)}
                        </p>
                        <p className="mt-1 text-[9px] font-semibold uppercase tracking-[0.3em] text-ink-soft">
                          {u.l}
                        </p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
            <div className="mt-12 text-center">
              <a
                href={GOOGLE_CALENDAR_URL}
                target="_blank"
                rel="noreferrer"
                className={btnDark}
              >
                Reservar esta data
              </a>
            </div>
          </div>
        </section>

        {/* 02 — Local */}
        <section className="reveal bg-soft-alt px-6 py-20 text-center sm:px-10">
          <div className="mx-auto max-w-2xl">
            <SectionHead num="02" label="Onde será" title="O Local" />
            <div className="mt-10 flex flex-col items-center text-center">
              <p className="font-caps text-xl font-semibold uppercase leading-snug tracking-[0.08em] text-navy">
                Colonial Garden
                <br />
                D' Festas e Eventos
              </p>
              <p className="mt-5 text-sm font-light leading-[1.9] text-ink-soft">
                Av. Presidente Kennedy, 655 · Centro, São Gonçalo/RJ
                <br />
                Ao lado do Clube Mauá
              </p>
              <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
                <a href={MAPS_URL} target="_blank" rel="noreferrer" className={btnDark}>
                  Traçar rota até lá
                </a>
                <a href={WAZE_URL} target="_blank" rel="noreferrer" className={btnDark}>
                  Abrir no Waze
                </a>
                <a href={UBER_URL} target="_blank" rel="noreferrer" className={btnDark}>
                  Pedir Uber até o local
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* 03 — Confirmação */}
        <section className="reveal px-6 py-20 text-center sm:px-10">
          <div className="mx-auto max-w-2xl">
            <SectionHead num="03" label="Confirme" title="Confirme sua Presença" />
            <div className="mt-8 flex flex-col items-center gap-8 text-center">
              <p className="mx-auto max-w-sm text-sm font-light leading-[1.9] text-ink-soft">
                Confirme pelo formulário — é rapidinho.
              </p>
              <p className="mx-auto rounded-full border border-silver bg-white px-6 py-3 text-center text-[11px] font-semibold uppercase tracking-[0.25em] text-navy shadow-frost">
                Confirme sua presença até{" "}
                <span className="silver-text">15 de fevereiro de 2027</span>
              </p>
              <p className="mx-auto -mt-4 max-w-sm text-center text-xs font-light leading-[1.8] text-ink-soft">
                Caso só consiga confirmar mais para frente, por favor, comunique à
                debutante.
              </p>
              <div className="shrink-0">
                <a
                  href={GOOGLE_FORM_URL}
                  target="_blank"
                  rel="noreferrer"
                  className={btnDark}
                >
                  Confirmar presença
                </a>
              </div>
              <a
                href={WHATSAPP_SHARE_URL}
                target="_blank"
                rel="noreferrer"
                className="inline-block rounded-full border border-silver bg-white px-8 py-4 text-[11px] font-semibold uppercase tracking-[0.3em] text-navy shadow-frost transition duration-300 hover:-translate-y-0.5 hover:shadow-lg active:scale-[0.98]"
              >
                Compartilhar no WhatsApp
              </a>
            </div>
          </div>
        </section>

        {/* 04 — Presentes */}
        <section className="reveal bg-soft-alt px-6 py-20 text-center sm:px-10">
          <div className="mx-auto max-w-2xl">
            <SectionHead num="04" label="Com carinho" title="Dica de Presente" />
            <p className="mx-auto mt-8 max-w-md text-sm font-light leading-[1.9] text-ink-soft">
              Sua presença já é o maior presente. Algumas sugestões:
            </p>
            <ol className="mt-8 border-t border-silver">
              {gifts.map((g, i) => (
                <li
                  key={g}
                  className="flex items-baseline justify-center gap-5 border-b border-silver/80 py-4 text-center transition duration-300 hover:-translate-y-0.5"
                >
                  <span className="silver-text font-caps text-xs font-bold tracking-[0.2em]">
                    {pad(i + 1)}
                  </span>
                  <span className="font-caps text-base uppercase tracking-[0.12em] text-navy">
                    {g}
                  </span>
                </li>
              ))}
            </ol>
            <div className="mt-10 mx-auto max-w-xl rounded-3xl border border-silver bg-white px-6 py-5 text-center shadow-frost ring-1 ring-silver-light/70">
              <p className="text-[10px] font-semibold uppercase tracking-[0.35em] text-ink-soft">
                Um pedido com carinho
              </p>
              <p className="mt-3 text-sm font-light leading-[1.9] text-ink">
                A Manuela é{" "}
                <strong className="font-semibold text-navy">
                  alérgica a creme corporal e a perfume
                </strong>
                — por favor, evite esses itens.
              </p>
            </div>
          </div>
        </section>

        {/* 05 — Dress code */}
        <section className="reveal px-6 py-20 text-center sm:px-10">
          <div className="mx-auto max-w-2xl">
            <SectionHead num="05" label="Como se vestir" title="Dress Code" />
            <div className="mt-10 grid gap-10 sm:grid-cols-2">
              <div>
                <p className="font-caps text-[clamp(1.6rem,7vw,2.4rem)] font-semibold uppercase leading-tight tracking-[0.1em] text-navy">
                  Esporte
                  <br />
                  Fino
                </p>
                <p className="mx-auto mt-6 max-w-sm text-sm font-light leading-[1.9] text-ink-soft">
                  Sugerimos traje{" "}
                  <strong className="font-semibold text-navy">esporte fino</strong>,
                  confortável e em sintonia com a festa.
                </p>
              </div>
              <div className="sm:border-l sm:border-silver sm:pl-10">
                <p className="text-[10px] font-semibold uppercase tracking-[0.35em] text-ink-soft">
                  Pedido especial
                </p>
                <p className="mt-4 text-sm font-light leading-[1.9] text-ink">
                  Pedimos, com carinho, que{" "}
                  <strong className="font-semibold text-navy underline decoration-ice-deep decoration-1 underline-offset-4">
                    evitem tons de azul
                  </strong>
                  : o azul é a cor da debutante e da família nesta noite.
                </p>
              </div>
            </div>
          </div>
        </section>

                {/* 06 — Mural de recados */}
        <section className="reveal bg-soft-alt px-6 py-20 text-center sm:px-10">
          <div className="mx-auto max-w-3xl">
            <SectionHead num="06" label="Livro de memórias" title="Mural de Recados" />
            <p className="mx-auto mt-8 max-w-md text-sm font-light leading-[1.9] text-ink-soft">
              Deixe um recado carinhoso para a Manu. As mensagens aprovadas pela
              família aparecerão neste mural.
            </p>
            <div className="mt-10 grid gap-4 sm:grid-cols-3">
              {[
                "Deixe aqui seu recado para a Manu",
                "As mensagens aprovadas aparecerão neste mural",
                "Um voto de parabéns para guardar com carinho",
              ].map((text) => (
                <article
                  key={text}
                  className="glass-card rounded-3xl px-5 py-8 text-center"
                >
                  <p aria-hidden className="text-silver-deep">✦</p>
                  <p className="mt-3 text-sm font-light leading-[1.9] text-ink">{text}</p>
                </article>
              ))}
            </div>
            <a
              href={MURAL_FORM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className={`${btnDark} mt-10`}
            >
              Deixar um recado
            </a>
          </div>
        </section>

        {/* Encerramento */}
        <section className="relative overflow-hidden bg-soft-night px-6 py-24 text-white sm:px-10">
          <Snowfall count={40} />
          <div className="relative z-10 mx-auto max-w-2xl text-center">
            <ManuelaLogo theme="silver" className="mx-auto w-[min(138px,38vw)]" />
            <p className="mt-8 text-[10px] font-semibold uppercase tracking-[0.45em] text-ice-soft">
              Manuela Andrade · 15 anos
            </p>
            <p className="font-script text-glow mt-8 text-[clamp(2.4rem,11vw,4.2rem)] leading-[1.15]">
              Espero por você
            </p>
            <div aria-hidden className="mx-auto mt-10 silver-line h-px w-20" />
            <p className="font-caps mt-8 text-sm uppercase tracking-[0.4em]">
              06 · 03 · 2027 — 19h
            </p>
          </div>
        </section>

        <footer className="bg-ivory px-6 py-8">
          <div className="mx-auto flex max-w-2xl flex-wrap items-center justify-center gap-x-6 gap-y-2 text-center text-[9px] font-semibold uppercase tracking-[0.3em] text-ink-soft">
            <span>Convite digital</span>
            <span>Prévia para aprovação da debutante</span>
          </div>
        </footer>
      </main>

      {/* Música do convite em loop (arquivo próprio) */}
      <audio
        ref={audioRef}
        src={MUSIC_SRC}
        loop
        preload="auto"
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
      />

      {/* Botão flutuante de pausar/tocar */}
      {stage !== "closed" && (
        <button
          type="button"
          onClick={toggleMusic}
          aria-label={isPlaying ? "Pausar música" : "Tocar música"}
          title={isPlaying ? "Pausar música" : "Tocar música"}
          className="fixed bottom-5 right-5 z-50 flex h-16 w-16 items-center justify-center rounded-full border border-silver-light/80 bg-navy/95 p-0 text-white shadow-frost backdrop-blur transition hover:bg-navy-soft active:scale-[0.98]"
          style={{ marginBottom: "env(safe-area-inset-bottom)" }}
        >
          <span aria-hidden className="text-base leading-none">{isPlaying ? "❚❚" : "▶"}</span>
        </button>
      )}
    </div>
  );
}
