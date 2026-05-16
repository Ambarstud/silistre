"use client";

import { useRef, useState, useCallback } from "react";

interface Sound {
  id: string;
  name: string;
  description: string;
  file: string;
  category: "ceremony" | "march";
}

const SOUNDS: Sound[] = [
  {
    id: "hazirlik-toka",
    name: "Hazırlık Toka",
    description: "Toka sancak öncesi hazırlık ikazı",
    file: "/audio/hazirlik-toka.mp3",
    category: "ceremony",
  },
  {
    id: "hazirlik-arya",
    name: "Hazırlık Arya",
    description: "Arya sancak öncesi hazırlık ikazı",
    file: "/audio/hazirlik-arya.mp3",
    category: "ceremony",
  },
  {
    id: "lumbaragzi",
    name: "Lumbarağzı",
    description: "Gemi giriş / çıkış dikkat ikazı",
    file: "/audio/lumbaragzi.mp3",
    category: "ceremony",
  },
  {
    id: "sancak-basi",
    name: "Sancak Başı",
    description: "Sancak töreni ve görev yeri ikazı",
    file: "/audio/sancak-basi.mp3",
    category: "ceremony",
  },
  {
    id: "silistre-toka-arya",
    name: "Toka / Arya Silistre",
    description: "Bayrak toka veya arya esnasında çalınan silistre sesi",
    file: "/audio/silistre-toka-arya.mp3",
    category: "ceremony",
  },
  {
    id: "mars-1",
    name: "Denizci Marşı 1",
    description: "Denizci temalı marş",
    file: "/audio/mars-1.mp3",
    category: "march",
  },
  {
    id: "mars-2",
    name: "Denizci Marşı 2",
    description: "Tören ve moral amacıyla kullanılabilecek marş",
    file: "/audio/mars-2.mp3",
    category: "march",
  },
];

const ceremonySounds = SOUNDS.filter((s) => s.category === "ceremony");
const marchSounds = SOUNDS.filter((s) => s.category === "march");

// SVG icons
function AnchorIcon({ size = 40 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="anchor-icon"
      style={{ color: "var(--gold-500)" }}
    >
      <circle cx="12" cy="5" r="2" />
      <line x1="12" y1="7" x2="12" y2="20" />
      <path d="M5 14H2a10 10 0 0 0 20 0h-3" />
      <line x1="12" y1="7" x2="7" y2="10" />
      <line x1="12" y1="7" x2="17" y2="10" />
    </svg>
  );
}

function PlayIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
      <path d="M8 5v14l11-7z" />
    </svg>
  );
}

function StopIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
      <rect x="6" y="6" width="12" height="12" rx="1" />
    </svg>
  );
}

function WaveIcon() {
  return (
    <svg
      width="22"
      height="16"
      viewBox="0 0 40 28"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M2 14 C6 6, 10 22, 14 14 C18 6, 22 22, 26 14 C30 6, 34 22, 38 14"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
        fill="none"
      />
    </svg>
  );
}

function PlayingBars() {
  return (
    <span className="flex items-end gap-[3px] h-5" aria-hidden>
      {[0, 1, 2, 3].map((i) => (
        <span
          key={i}
          className="playing-bar"
          style={{ height: "16px", animationDelay: `${i * 0.15}s` }}
        />
      ))}
    </span>
  );
}

export default function Home() {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [playingId, setPlayingId] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const playingSound = SOUNDS.find((s) => s.id === playingId) ?? null;

  const stopCurrent = useCallback(() => {
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
      audioRef.current = null;
    }
    setPlayingId(null);
    setError(null);
  }, []);

  const playSound = useCallback(
    (sound: Sound) => {
      if (playingId === sound.id) {
        stopCurrent();
        return;
      }

      stopCurrent();

      const audio = new Audio(sound.file);
      audioRef.current = audio;
      setPlayingId(sound.id);
      setError(null);

      audio.play().catch(() => {
        setError(`"${sound.name}" ses dosyası bulunamadı.`);
        setPlayingId(null);
        audioRef.current = null;
      });

      audio.addEventListener("ended", () => {
        setPlayingId(null);
        audioRef.current = null;
      });
    },
    [playingId, stopCurrent]
  );

  return (
    <main
      className="min-h-dvh flex flex-col"
      style={{ background: "var(--navy-900)" }}
    >
      {/* Header */}
      <header
        className="relative flex flex-col items-center pt-10 pb-8 px-4"
        style={{
          background:
            "linear-gradient(180deg, var(--navy-950) 0%, var(--navy-900) 100%)",
          borderBottom: "1px solid rgba(201, 168, 76, 0.2)",
        }}
      >
        {/* Top badge */}
        <div
          className="mb-5 px-3 py-1 rounded-full text-xs tracking-widest uppercase"
          style={{
            background: "rgba(201, 168, 76, 0.1)",
            border: "1px solid rgba(201, 168, 76, 0.3)",
            color: "var(--gold-400)",
            fontFamily: "monospace",
          }}
        >
          Web Prototip
        </div>

        {/* Anchor + Title */}
        <div className="flex items-center gap-4 mb-2">
          <AnchorIcon size={42} />
          <h1
            className="gold-shimmer font-bold tracking-[0.15em] uppercase"
            style={{ fontSize: "clamp(2rem, 8vw, 3rem)" }}
          >
            Silistre
          </h1>
          <AnchorIcon size={42} />
        </div>

        <p
          className="text-center tracking-widest uppercase text-sm mb-6"
          style={{ color: "var(--muted)", letterSpacing: "0.2em" }}
        >
          Denizci Tören ve Ses Asistanı
        </p>

        {/* Status bar */}
        <div
          className="flex items-center gap-3 px-5 py-2.5 rounded-full min-w-64 justify-center"
          style={{
            background: playingSound
              ? "rgba(201, 168, 76, 0.12)"
              : "rgba(15, 32, 64, 0.8)",
            border: `1px solid ${playingSound ? "var(--gold-600)" : "rgba(138, 155, 176, 0.2)"}`,
            transition: "all 0.3s ease",
          }}
        >
          {playingSound ? (
            <>
              <PlayingBars />
              <span
                className="text-sm font-medium tracking-wide"
                style={{ color: "var(--gold-400)" }}
              >
                {playingSound.name}
              </span>
            </>
          ) : (
            <>
              <span
                className="w-2 h-2 rounded-full"
                style={{ background: "#2ecc71" }}
              />
              <span
                className="text-sm tracking-widest"
                style={{ color: "var(--muted)" }}
              >
                HAZIR
              </span>
            </>
          )}
        </div>
      </header>

      <div className="flex-1 px-4 py-6 max-w-2xl w-full mx-auto flex flex-col gap-8">
        {/* Error message */}
        {error && (
          <div
            className="animate-fade-in px-4 py-3 rounded-xl text-sm flex items-center gap-2"
            style={{
              background: "rgba(229, 62, 62, 0.12)",
              border: "1px solid rgba(229, 62, 62, 0.35)",
              color: "#fc8181",
            }}
          >
            <span>⚠</span>
            <span>{error}</span>
          </div>
        )}

        {/* TÖREN SESLERİ */}
        <section>
          <div className="section-divider mb-5">
            <span
              className="text-xs font-bold tracking-[0.3em] uppercase"
              style={{ color: "var(--gold-500)" }}
            >
              Tören Sesleri
            </span>
          </div>

          <div className="grid grid-cols-1 gap-3">
            {ceremonySounds.map((sound) => {
              const isPlaying = playingId === sound.id;
              return (
                <button
                  key={sound.id}
                  onClick={() => playSound(sound)}
                  className={`card-navy rounded-2xl px-5 py-4 flex items-center gap-4 text-left w-full ${isPlaying ? "active" : ""}`}
                  style={{ cursor: "pointer" }}
                  aria-pressed={isPlaying}
                >
                  {/* Icon area */}
                  <div
                    className="flex-shrink-0 w-12 h-12 rounded-xl flex items-center justify-center"
                    style={{
                      background: isPlaying
                        ? "rgba(201, 168, 76, 0.2)"
                        : "rgba(15, 32, 64, 0.8)",
                      border: `1px solid ${isPlaying ? "var(--gold-500)" : "rgba(201, 168, 76, 0.15)"}`,
                      transition: "all 0.25s ease",
                    }}
                  >
                    {isPlaying ? (
                      <PlayingBars />
                    ) : (
                      <span style={{ color: "var(--gold-600)" }}>
                        <WaveIcon />
                      </span>
                    )}
                  </div>

                  {/* Text */}
                  <div className="flex-1 min-w-0">
                    <div
                      className="font-semibold text-base truncate"
                      style={{
                        color: isPlaying ? "var(--gold-400)" : "var(--white)",
                        transition: "color 0.25s ease",
                      }}
                    >
                      {sound.name}
                    </div>
                    <div
                      className="text-xs mt-0.5 truncate"
                      style={{ color: "var(--muted)" }}
                    >
                      {sound.description}
                    </div>
                  </div>

                  {/* Action indicator */}
                  <div
                    className="flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center"
                    style={{
                      background: isPlaying
                        ? "rgba(229, 62, 62, 0.15)"
                        : "rgba(201, 168, 76, 0.1)",
                      border: `1px solid ${isPlaying ? "rgba(229,62,62,0.4)" : "rgba(201,168,76,0.2)"}`,
                      color: isPlaying ? "#fc8181" : "var(--gold-500)",
                      transition: "all 0.25s ease",
                    }}
                  >
                    {isPlaying ? <StopIcon /> : <PlayIcon />}
                  </div>
                </button>
              );
            })}
          </div>
        </section>

        {/* DENİZCİ MARŞLARI */}
        <section>
          <div className="section-divider mb-5">
            <span
              className="text-xs font-bold tracking-[0.3em] uppercase"
              style={{ color: "var(--gold-500)" }}
            >
              Denizci Marşları
            </span>
          </div>

          <div className="flex flex-col gap-3">
            {marchSounds.map((sound) => {
              const isPlaying = playingId === sound.id;
              return (
                <button
                  key={sound.id}
                  onClick={() => playSound(sound)}
                  className={`card-navy rounded-2xl px-5 py-4 flex items-center gap-4 text-left w-full ${isPlaying ? "active" : ""}`}
                  style={{ cursor: "pointer" }}
                  aria-pressed={isPlaying}
                >
                  {/* Icon */}
                  <div
                    className="flex-shrink-0 w-12 h-12 rounded-xl flex items-center justify-center"
                    style={{
                      background: isPlaying
                        ? "rgba(201, 168, 76, 0.2)"
                        : "rgba(15, 32, 64, 0.8)",
                      border: `1px solid ${isPlaying ? "var(--gold-500)" : "rgba(201, 168, 76, 0.15)"}`,
                      transition: "all 0.25s ease",
                    }}
                  >
                    {isPlaying ? (
                      <PlayingBars />
                    ) : (
                      <span style={{ color: "var(--gold-600)", fontSize: "22px" }}>
                        ♪
                      </span>
                    )}
                  </div>

                  {/* Text */}
                  <div className="flex-1 min-w-0">
                    <div
                      className="font-semibold text-base truncate"
                      style={{
                        color: isPlaying ? "var(--gold-400)" : "var(--white)",
                        transition: "color 0.25s ease",
                      }}
                    >
                      {sound.name}
                    </div>
                    <div
                      className="text-xs mt-0.5 truncate"
                      style={{ color: "var(--muted)" }}
                    >
                      {sound.description}
                    </div>
                  </div>

                  {/* Action */}
                  <div
                    className="flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center"
                    style={{
                      background: isPlaying
                        ? "rgba(229, 62, 62, 0.15)"
                        : "rgba(201, 168, 76, 0.1)",
                      border: `1px solid ${isPlaying ? "rgba(229,62,62,0.4)" : "rgba(201,168,76,0.2)"}`,
                      color: isPlaying ? "#fc8181" : "var(--gold-500)",
                      transition: "all 0.25s ease",
                    }}
                  >
                    {isPlaying ? <StopIcon /> : <PlayIcon />}
                  </div>
                </button>
              );
            })}
          </div>
        </section>

        {/* Global Stop */}
        {playingId && (
          <div className="animate-fade-in">
            <button
              onClick={stopCurrent}
              className="btn-stop w-full py-4 rounded-2xl flex items-center justify-center gap-3 font-semibold tracking-widest uppercase text-sm"
              style={{ color: "#fc8181" }}
            >
              <StopIcon />
              Durdur
            </button>
          </div>
        )}

        {/* Warning */}
        <div
          className="rounded-2xl px-5 py-4 text-xs leading-relaxed"
          style={{
            background: "rgba(15, 32, 64, 0.6)",
            border: "1px solid rgba(138, 155, 176, 0.15)",
            color: "var(--muted)",
          }}
        >
          <span
            className="font-semibold"
            style={{ color: "rgba(201,168,76,0.7)" }}
          >
            ⚠ Önemli Uyarı:{" "}
          </span>
          Bu uygulama resmî talimatname yerine geçmez. Kullanımda gemide
          yürürlükteki emir, talimat ve komutan direktifleri esas alınır.
          Silistre yalnızca yardımcı bir ses oynatma ve tören hazırlık aracıdır.
        </div>
      </div>

      {/* Footer */}
      <footer
        className="py-5 text-center text-xs tracking-widest"
        style={{
          color: "rgba(138, 155, 176, 0.5)",
          borderTop: "1px solid rgba(201, 168, 76, 0.1)",
        }}
      >
        SİLİSTRE · {new Date().getFullYear()}
      </footer>
    </main>
  );
}
