import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useMemo, useRef, useState } from "react";

// TODO(Edson): troque "#" pelo link real do formulário do Google quando ele estiver pronto.
const GOOGLE_FORM_URL = "#";
const MAPS_URL =
  "https://www.google.com/maps/search/?api=1&query=" +
  encodeURIComponent("Colonial Garden D' Festas e Eventos, Av. Presidente Kennedy, 655, Centro, São Gonçalo/RJ");
const SPOTIFY_TRACK_URI = "spotify:track:3HsMExbpUY2o0Mf275NwOT";
const SPOTIFY_IFRAME_API = "https://open.spotify.com/embed/iframe-api/v1";

// Tipos mínimos da Spotify iFrame API (EmbedController).
type SpotifyEmbedController = {
  play: () => void;
  pause: () => void;
  togglePlay: () => void;
  addListener: (
    event: "ready" | "playback_update",
    cb: (e: { data?: { isPaused?: boolean } }) => void,
  ) => void;
};
type SpotifyIFrameAPI = {
  createController: (
    element: HTMLElement,
    options: { uri: string; width?: string | number; height?: string | number },
    callback: (controller: SpotifyEmbedController) => void,
  ) => void;
};
declare global {
  interface Window {
    onSpotifyIframeApiReady?: (api: SpotifyIFrameAPI) => void;
  }
}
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
    ],
  }),
  component: Index,
});

function Snowfall({ count = 70 }: { count?: number }) {
  const flakes = useMemo(
    () =>
      Array.from({ length: count }, (_, i) => ({
        id: i,
        left: Math.random() * 100,
        size: 3 + Math.random() * 7,
        duration: 9 + Math.random() * 12,
        delay: -Math.random() * 18,
        drift: -24 + Math.random() * 48,
        opacity: 0.45 + Math.random() * 0.55,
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
            } as React.CSSProperties
          }
        />
      ))}
      <style>{`
        .snowfall{position:absolute;inset:0;overflow:hidden;pointer-events:none}
        .snowflake{position:absolute;top:-4%;border-radius:9999px;background:radial-gradient(circle,#fff 0%,rgba(255,255,255,.55) 60%,transparent 72%);animation-name:snow-fall;animation-timing-function:linear;animation-iteration-count:infinite;will-change:transform}
        @keyframes snow-fall{0%{transform:translate3d(0,-5vh,0)}100%{transform:translate3d(var(--drift,0),112vh,0)}}
        @media (prefers-reduced-motion: reduce){.snowflake{animation:none;display:none}}
      `}</style>
    </div>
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
      { threshold: 0.12 },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [open]);
}

const pad = (n: number) => String(n).padStart(2, "0");

function CalendarMarch2027() {
  // Março/2027: dia 1 cai numa segunda-feira; semana começando no domingo => 1 casa vazia.
  const blanks = [null];
  const days = Array.from({ length: 31 }, (_, i) => i + 1);
  return (
    <div className="glass-card mx-auto max-w-sm rounded-3xl p-5">
      <p className="font-caps text-center text-sm tracking-[0.35em] text-ink">MARÇO · 2027</p>
      <div className="mt-4 grid grid-cols-7 gap-1 text-center text-[11px] font-semibold tracking-widest text-ink-soft">
        {["D", "S", "T", "Q", "Q", "S", "S"].map((d, i) => (
          <span key={i} className="py-1">{d}</span>
        ))}
        {blanks.map((_, i) => (
          <span key={`b${i}`} />
        ))}
        {days.map((d) =>
          d === 6 ? (
            <span key={d} className="relative grid place-items-center py-1">
              <span aria-hidden className="absolute text-3xl leading-none text-ice-deep soft-pulse">♥</span>
              <span className="relative z-10 font-bold text-white">{d}</span>
            </span>
          ) : (
            <span key={d} className="py-1 text-ink">{d}</span>
          ),
        )}
      </div>
      <p className="mt-3 text-center text-sm text-ink-soft">
        Sábado, <strong className="text-ink">6 de março</strong>, às <strong className="text-ink">19h</strong>
      </p>
    </div>
  );
}

function SectionTitle({ script, caps }: { script: string; caps?: string }) {
  return (
    <div className="text-center">
      {caps ? (
        <p className="font-caps text-xs tracking-[0.4em] text-ink-soft">{caps}</p>
      ) : null}
      <h2 className="font-script mt-1 text-[clamp(1.9rem,8vw,3rem)] leading-tight text-ink">{script}</h2>
      <div aria-hidden className="mx-auto mt-2 flex items-center justify-center gap-2 text-ice-deep">
        <span className="h-px w-10 bg-ice-deep/50" />
        <span>❄</span>
        <span className="h-px w-10 bg-ice-deep/50" />
      </div>
    </div>
  );
}

function Index() {
  const [stage, setStage] = useState<"closed" | "opening" | "open">("closed");
  const [isPlaying, setIsPlaying] = useState(false);
  const countdown = useCountdown(PARTY_DATE);
  const mainRef = useRef<HTMLElement>(null);
  const spotifyMountRef = useRef<HTMLDivElement>(null);
  const controllerRef = useRef<SpotifyEmbedController | null>(null);
  const pendingPlayRef = useRef(false);
  useReveal(stage === "open");

  useEffect(() => {
    document.body.style.overflow = stage === "open" ? "" : "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, [stage]);

  // Spotify iFrame API: cria o controller já na tela do envelope, para a
  // música poder começar no toque de abrir (gesto que libera o áudio).
  useEffect(() => {
    let cancelled = false;
    const setup = (api: SpotifyIFrameAPI) => {
      if (cancelled || !spotifyMountRef.current || controllerRef.current) return;
      api.createController(
        spotifyMountRef.current,
        { uri: SPOTIFY_TRACK_URI, width: "100%", height: 80 },
        (controller) => {
          controllerRef.current = controller;
          controller.addListener("playback_update", (e) => {
            if (typeof e.data?.isPaused === "boolean") setIsPlaying(!e.data.isPaused);
          });
          controller.addListener("ready", () => {
            if (pendingPlayRef.current) {
              pendingPlayRef.current = false;
              controller.play();
            }
          });
          if (pendingPlayRef.current) {
            pendingPlayRef.current = false;
            controller.play();
          }
        },
      );
    };
    window.onSpotifyIframeApiReady = setup;
    if (!document.querySelector(`script[src="${SPOTIFY_IFRAME_API}"]`)) {
      const script = document.createElement("script");
      script.src = SPOTIFY_IFRAME_API;
      script.async = true;
      document.body.appendChild(script);
    }
    return () => {
      cancelled = true;
    };
  }, []);

  const playMusic = () => {
    if (controllerRef.current) controllerRef.current.play();
    else pendingPlayRef.current = true;
  };

  const toggleMusic = () => {
    if (controllerRef.current) controllerRef.current.togglePlay();
    else playMusic();
  };

  const openInvite = () => {
    if (stage !== "closed") return;
    playMusic();
    setStage("opening");
    window.setTimeout(() => {
      setStage("open");
      mainRef.current?.scrollIntoView({ behavior: "smooth" });
    }, 1900);
  };

  const gifts = [
    { icon: "✿", label: "Perfumes" },
    { icon: "✦", label: "Maquiagem" },
    { icon: "❀", label: "Bolsas" },
    { icon: "♡", label: "Acessórios" },
    { icon: "❦", label: "Livros" },
    { icon: "✧", label: "Pix (a definir)" },
  ];

  return (
    <div className="relative min-h-screen overflow-x-clip bg-ice-pale font-sans text-ink">
      {/* ---------- Envelope com neve ---------- */}
      {stage !== "open" && (
        <div
          className={`envelope-screen fixed inset-0 z-50 flex flex-col items-center justify-center bg-night px-6 text-center ${
            stage === "opening" ? "is-leaving" : ""
          }`}
          style={stage === "opening" ? { transitionDelay: "1.15s" } : undefined}
        >
          <Snowfall count={90} />
          <p className="font-caps relative z-10 text-xs tracking-[0.45em] text-white/90">
            VOCÊ RECEBEU UM CONVITE
          </p>
          <h1 className="font-script relative z-10 mt-3 text-[clamp(2rem,9vw,3.5rem)] leading-tight text-white text-glow">
            Manuela Andrade
          </h1>
          <p className="font-caps relative z-10 mt-1 text-sm tracking-[0.35em] text-white/90">
            15 ANOS
          </p>

          <button
            type="button"
            onClick={openInvite}
            aria-label="Abrir o convite"
            className="envelope-float relative z-10 mt-10 cursor-pointer border-0 bg-transparent p-0"
          >
            <span className={`envelope block ${stage === "opening" ? "is-open" : ""}`}>
              <span className="envelope-back" />
              <span className="envelope-letter flex flex-col items-center justify-center gap-1 px-4">
                <span className="font-script text-3xl text-ink">Manuela</span>
                <span className="font-caps text-[10px] tracking-[0.35em] text-ink-soft">
                  06 · 03 · 2027
                </span>
              </span>
              <span className="envelope-front-wrap">
                <span className="envelope-front" />
              </span>
              <span className="envelope-flap-wrap">
                <span className="envelope-flap" />
              </span>
              <span className="envelope-seal font-script text-2xl">M</span>
            </span>
          </button>

          <button
            type="button"
            onClick={openInvite}
            className="relative z-10 mt-10 rounded-full bg-white px-8 py-3.5 text-sm font-bold tracking-wide text-ink shadow-frost transition hover:scale-[1.03] active:scale-95"
          >
            ❄ Toque aqui para abrir o convite
          </button>
          <p className="relative z-10 mt-4 max-w-xs text-xs leading-relaxed text-white/85">
            Ao abrir, a música do convite começa a tocar. Aumente o volume se quiser ouvir.
          </p>
        </div>
      )}

      {/* ---------- Convite ---------- */}
      <main ref={mainRef} className="relative">
        {/* Hero */}
        <section className="relative overflow-hidden bg-sky px-6 pb-16 pt-16 text-center">
          <Snowfall count={60} />
          <div className="relative z-10">
            <div className="mx-auto grid h-24 w-24 place-items-center rounded-full border border-white/70 bg-white/25 backdrop-blur">
              <span className="font-script text-3xl text-white text-glow">M</span>
            </div>
            <p className="font-caps mt-6 text-xs tracking-[0.45em] text-white/95">
              COM MUITA ALEGRIA, CONVIDAMOS VOCÊ
            </p>
            <h2 className="font-script mt-3 text-[clamp(2.2rem,10vw,4.5rem)] leading-[1.15] text-white text-glow">
              Manuela Andrade
            </h2>
            <p className="font-caps mt-3 text-base tracking-[0.4em] text-white">
              MEUS 15 ANOS
            </p>
            <p className="mx-auto mt-6 max-w-md text-sm leading-relaxed text-white/95">
              “Como a neve que cai suave e transforma tudo em magia, chegou o momento
              de celebrar um novo capítulo. Venha viver essa noite comigo!”
            </p>

            {/* Música: crédito discreto; o player fica oculto e o controle é o botão flutuante */}
            <p className="mt-8 text-xs font-semibold tracking-wide text-white/90">
              ♪ Love Story – Piano Cover · Andy Morris
            </p>
          </div>
        </section>

        {/* Save the date */}
        <section className="reveal relative px-6 py-14">
          <SectionTitle caps="RESERVE ESTA DATA" script="Save the Date" />
          <div className="mt-8">
            <CalendarMarch2027 />
          </div>

          <div className="mx-auto mt-10 max-w-md text-center">
            <p className="font-caps text-xs tracking-[0.4em] text-ink-soft">CONTAGEM REGRESSIVA</p>
            {countdown.done ? (
              <p className="font-script mt-3 text-3xl leading-snug text-ink">É hoje! Venha celebrar conosco ❄</p>
            ) : (
              <div className="mt-4 grid grid-cols-4 gap-2">
                {[
                  { v: countdown.days, l: "dias" },
                  { v: countdown.hours, l: "horas" },
                  { v: countdown.minutes, l: "min" },
                  { v: countdown.seconds, l: "seg" },
                ].map((u) => (
                  <div key={u.l} className="glass-card rounded-2xl px-1 py-3">
                    <p className="font-caps text-2xl font-bold text-ink">{pad(u.v)}</p>
                    <p className="text-[11px] font-semibold uppercase tracking-widest text-ink-soft">{u.l}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </section>

        {/* Local */}
        <section className="reveal relative overflow-hidden bg-frost-gradient px-6 py-14">
          <Snowfall count={35} />
          <div className="relative z-10">
            <SectionTitle caps="ONDE SERÁ" script="O Local" />
            <div className="glass-card mx-auto mt-8 max-w-md rounded-3xl p-6 text-center">
              <p className="text-3xl" aria-hidden>⌂</p>
              <p className="font-caps mt-2 text-lg font-semibold tracking-wide text-ink">
                Colonial Garden D' Festas e Eventos
              </p>
              <p className="mt-1 text-sm text-ink-soft">
                Av. Presidente Kennedy, 655, Centro, São Gonçalo/RJ
                <br />
                (ao lado do Clube Mauá)
              </p>
              <p className="mt-3 text-sm text-ink-soft">
                Sábado, 6 de março de 2027, às 19h
              </p>
              <a
                href={MAPS_URL}
                target="_blank"
                rel="noreferrer"
                className="mt-5 inline-block rounded-full bg-ice-deep px-7 py-3 text-sm font-bold text-white shadow-frost transition hover:scale-[1.03] active:scale-95"
              >
                📍 Toque aqui para ver a localização
              </a>
            </div>
          </div>
        </section>

        {/* Confirmação */}
        <section className="reveal px-6 py-14 text-center">
          <SectionTitle caps="SUA PRESENÇA É ESSENCIAL" script="Confirme sua Presença" />
          <p className="mx-auto mt-5 max-w-md text-sm leading-relaxed text-ink-soft">
            Para organizarmos tudo com carinho, confirme sua presença pelo formulário.
            É rapidinho!
          </p>
          <a
            href={GOOGLE_FORM_URL}
            {...(GOOGLE_FORM_URL !== "#"
              ? { target: "_blank", rel: "noreferrer" }
              : { onClick: (e: React.MouseEvent) => e.preventDefault() })}
            className="mt-6 inline-block rounded-full bg-ice-deep px-8 py-4 text-base font-bold text-white shadow-frost transition hover:scale-[1.03] active:scale-95"
          >
            ✎ Toque aqui para confirmar presença
          </a>
          {GOOGLE_FORM_URL === "#" && (
            <p className="mt-3 text-xs text-ink-soft">
              (Link do formulário em breve — prévia para aprovação)
            </p>
          )}
        </section>

        {/* Presentes */}
        <section className="reveal relative overflow-hidden bg-frost-gradient px-6 py-14">
          <Snowfall count={30} />
          <div className="relative z-10">
            <SectionTitle caps="SE QUISER PRESENTEAR" script="Dica de Presente" />
            <p className="mx-auto mt-5 max-w-md text-center text-sm leading-relaxed text-ink-soft">
              Sua presença já é o maior presente! Mas, se quiser presentear,
              aqui vão algumas sugestões que a Manuela vai amar:
            </p>
            <div className="mx-auto mt-7 grid max-w-md grid-cols-2 gap-3">
              {gifts.map((g) => (
                <div key={g.label} className="glass-card rounded-2xl px-4 py-4 text-center">
                  <p className="text-xl text-ice-deep" aria-hidden>{g.icon}</p>
                  <p className="mt-1 text-sm font-semibold text-ink">{g.label}</p>
                </div>
              ))}
            </div>
            <div className="glass-card mx-auto mt-6 max-w-md rounded-3xl border-dashed p-5 text-center">
              <p className="text-sm leading-relaxed text-ink">
                ⚠ <strong>Um pedido com carinho:</strong> a Manuela é{" "}
                <strong>alérgica a creme corporal</strong>, então, por favor, evite esse
                item para cuidarmos bem dela. Obrigada pela compreensão!
              </p>
            </div>
          </div>
        </section>

        {/* Dress code */}
        <section className="reveal px-6 py-14 text-center">
          <SectionTitle caps="COMO SE VESTIR" script="Dress Code" />
          <div className="glass-card mx-auto mt-8 max-w-md rounded-3xl p-6">
            <p className="font-caps text-lg font-semibold tracking-[0.25em] text-ink">
              ESPORTE FINO
            </p>
            <p className="mt-5 text-sm leading-relaxed text-ink">
              <strong>Pedido especial:</strong> por favor,{" "}
              <strong className="underline decoration-ice-deep decoration-2 underline-offset-4">
                não use nenhum tom de azul
              </strong>
              . O azul é a cor da debutante nesta noite tão especial. 💙
            </p>
          </div>
        </section>

        {/* Encerramento */}
        <section className="relative overflow-hidden bg-night px-6 py-16 text-center">
          <Snowfall count={70} />
          <div className="relative z-10">
            <div className="mx-auto grid h-20 w-20 place-items-center rounded-full border border-white/70 bg-white/20 backdrop-blur">
              <span className="font-script text-4xl text-white text-glow">M</span>
            </div>
            <p className="font-script mt-6 text-[clamp(2.2rem,10vw,3.8rem)] leading-tight text-white text-glow">
              Espero por você!
            </p>
            <p className="font-caps mt-3 text-xs tracking-[0.4em] text-white/90">
              MANUELA ANDRADE · 06.03.2027 · 19H
            </p>
            <p className="mx-auto mt-5 max-w-sm text-sm leading-relaxed text-white/90">
              Colonial Garden D' Festas e Eventos, Av. Presidente Kennedy, 655, Centro, São Gonçalo/RJ (ao lado do Clube Mauá). Venha fazer parte dessa noite de neve, música e magia.
            </p>
          </div>
        </section>

        <footer className="bg-ice-pale px-6 py-6 text-center text-xs text-ink-soft">
          Convite digital · Prévia para aprovação da debutante
        </footer>
      </main>

      {/* Player do Spotify (oculto visualmente; controlado pela iFrame API) */}
      <div
        aria-hidden
        className="pointer-events-none fixed bottom-0 right-0 -z-10 h-20 w-80 max-w-full opacity-0"
      >
        <div ref={spotifyMountRef} />
      </div>

      {/* Botão flutuante de pausar/tocar a música */}
      {stage !== "closed" && (
        <button
          type="button"
          onClick={toggleMusic}
          aria-label={isPlaying ? "Pausar música" : "Tocar música"}
          className="fixed bottom-5 right-5 z-50 flex items-center gap-2 rounded-full border border-white/70 bg-ice-deep/90 px-5 py-3 text-sm font-bold text-white shadow-frost backdrop-blur transition hover:scale-[1.03] active:scale-95"
          style={{ marginBottom: "env(safe-area-inset-bottom)" }}
        >
          <span aria-hidden className="text-base leading-none">{isPlaying ? "❚❚" : "▶"}</span>
          {isPlaying ? "Pausar música" : "Tocar música"}
        </button>
      )}
    </div>
  );
}
