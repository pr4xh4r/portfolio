import React, { useEffect, useRef, useState } from 'react';
import { Mail, ArrowDown } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import { sound } from '../utils/audio';
import { assetUrl } from '../utils/assetUrl';

interface HeroProps {
  onWarpTo: (sectionId: string) => void;
}

const HERO_GREETING = 'hi, pr4xh4r here.';
const ACCENT_START = 4;
const ACCENT_END = 11;

export const Hero: React.FC<HeroProps> = ({ onWarpTo }) => {
  const { profile } = PORTFOLIO_DATA;
  const [typedCount, setTypedCount] = useState(0);
  const [typingCycle, setTypingCycle] = useState(0);
  const heardTypingRef = useRef(false);

  useEffect(() => {
    void sound.unlock();

    const unlockAndPlayIfMissed = async () => {
      const ok = await sound.unlock();
      if (ok && !heardTypingRef.current) {
        setTypingCycle((c) => c + 1);
      }
    };
    window.addEventListener('pointerdown', unlockAndPlayIfMissed, { once: true });
    window.addEventListener('keydown', unlockAndPlayIfMissed, { once: true });
    return () => {
      window.removeEventListener('pointerdown', unlockAndPlayIfMissed);
      window.removeEventListener('keydown', unlockAndPlayIfMissed);
    };
  }, []);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      setTypedCount(HERO_GREETING.length);
      return;
    }

    setTypedCount(0);
    let idx = 0;
    let timerId = 0;

    const typeNext = () => {
      idx += 1;
      setTypedCount(idx);
      const ch = HERO_GREETING[idx - 1];
      if (ch && ch !== ' ') {
        if (sound.isRunning()) {
          heardTypingRef.current = true;
          sound.playTerminalKey();
        }
      }
      if (idx < HERO_GREETING.length) {
        const delay = ch === ',' ? 170 : ch === ' ' ? 110 : 68 + Math.round(Math.random() * 42);
        timerId = window.setTimeout(typeNext, delay);
      }
    };

    timerId = window.setTimeout(typeNext, typingCycle === 0 ? 260 : 60);
    return () => window.clearTimeout(timerId);
  }, [typingCycle]);

  const prefixText = HERO_GREETING.slice(0, Math.min(typedCount, ACCENT_START));
  const accentText =
    typedCount > ACCENT_START
      ? HERO_GREETING.slice(ACCENT_START, Math.min(typedCount, ACCENT_END))
      : '';
  const suffixText = typedCount > ACCENT_END ? HERO_GREETING.slice(ACCENT_END, typedCount) : '';

  const handleSayHi = () => {
    sound.playSuccess();
    window.location.href = `mailto:${profile.email}`;
  };

  const handleReplayTyping = async () => {
    await sound.unlock();
    setTypingCycle((c) => c + 1);
  };

  return (
    <section id="hero" className="relative w-full min-h-[84vh] flex flex-col justify-center overflow-hidden pt-10 sm:pt-14 pb-12">
      {/* Centered Stacked Hero: Portrait on Top | Centered Info Below */}
      <div className="relative z-10 px-4 sm:px-6 lg:px-8 max-w-6xl w-full mx-auto">
        <div className="flex flex-col items-center text-center gap-8 sm:gap-10">
          {/* Top Center: Big Transparent Hero Portrait */}
          <div className="hero-enter-center flex justify-center items-center w-full">
            <img
              src={assetUrl('/hero_avatar.png')}
              alt={profile.name}
              className="w-[350px] max-w-full sm:w-[505px] md:w-[595px] lg:w-[640px] xl:w-[704px] h-auto object-contain block select-none drop-shadow-[0_18px_36px_rgba(0,0,0,0.35)]"
            />
          </div>

          {/* Below Portrait: Centered Identity, Focus Areas & CTAs */}
          <div className="hero-enter-right flex flex-col items-center text-center space-y-6 w-full">
            <div className="flex flex-col items-center space-y-3.5">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[10px] sm:text-[11px] font-medium tracking-wide text-[var(--text-muted)]">
                <span className="w-2 h-2 rounded-full bg-[var(--status-green)] animate-pulse" />
                <span>Physical AI Developer</span>
              </div>

              <h1
                onClick={handleReplayTyping}
                title="Replay typing"
                aria-label={HERO_GREETING}
                className="min-h-[1.08em] text-3xl sm:text-4xl lg:text-5xl font-pixel-head font-bold tracking-tight text-[var(--text-heading)] leading-[1.08] cursor-pointer select-none"
              >
                <span>{prefixText}</span>
                {accentText && <span className="text-[var(--accent)] inline-block">{accentText}</span>}
                <span>{suffixText}</span>
                <span className="text-[var(--accent)] ml-1 animate-terminal-blink">█</span>
              </h1>

              <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-none bg-[var(--bg-elevated)] border border-[var(--accent-border)] text-[var(--accent)] text-xs font-semibold">
                <img src={assetUrl('/buildx_logo.png')} alt="Build X" className="w-3.5 h-3.5 object-contain" />
                <span>Founder at Build X</span>
              </div>

              <p className="text-xs sm:text-sm text-[var(--text-dim)] max-w-xs sm:max-w-md lg:max-w-lg leading-relaxed pt-0.5">
                I build robots, Raspberry Pi hardware, and local computer vision tools—from wiring and CAD to working code.
              </p>
            </div>

            <div className="dev-card rounded-none p-4 sm:p-5 max-w-sm sm:max-w-md lg:max-w-lg w-full space-y-3">
              <div className="flex items-center justify-between text-[10px] sm:text-[11px] font-semibold text-[var(--accent)] uppercase tracking-wider pb-2 border-b border-[var(--border-muted)]">
                <span>What I Build</span>
                <span className="font-mono text-[10px] text-[var(--text-dim)]">3 Layers</span>
              </div>
              <div className="space-y-2.5 text-xs text-left">
                <div className="flex items-start gap-2.5 text-[var(--text-body)] leading-relaxed">
                  <span className="font-mono text-[10px] text-[var(--accent)] font-bold shrink-0 mt-0.5">01</span>
                  <span>Vision &amp; Local AI — YOLOv8, OpenCV, offline LLMs, and voice commands</span>
                </div>
                <div className="flex items-start gap-2.5 text-[var(--text-body)] leading-relaxed">
                  <span className="font-mono text-[10px] text-[var(--accent)] font-bold shrink-0 mt-0.5">02</span>
                  <span>Motors &amp; Sensors — Raspberry Pi, Arduino, PID control, and ultrasonic sensors</span>
                </div>
                <div className="flex items-start gap-2.5 text-[var(--text-body)] leading-relaxed">
                  <span className="font-mono text-[10px] text-[var(--accent)] font-bold shrink-0 mt-0.5">03</span>
                  <span>Build X — open-source hardware builds and live control dashboards</span>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-3">
              <button
                onClick={() => {
                  sound.playWarp();
                  onWarpTo('hardware');
                }}
                className="cred-tactile-btn inline-flex items-center gap-2 px-5 py-2.5 rounded-none text-xs sm:text-sm font-bold tracking-wide cursor-pointer"
              >
                <span>Hardware builds</span>
                <ArrowDown className="w-3.5 h-3.5" />
              </button>

              <button
                onClick={handleSayHi}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-none border border-[var(--border-subtle)] hover:border-[var(--accent)] bg-[var(--bg-surface)] text-[var(--text-heading)] hover:text-[var(--accent)] text-xs sm:text-sm font-medium tracking-wide transition-all cursor-pointer"
              >
                <Mail className="w-3.5 h-3.5" />
                <span>Say hello</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
