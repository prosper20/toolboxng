'use client';

import { useEffect, useRef, useState } from 'react';
import { trackEvent } from '@/utils/analytics';

const SLUG = 'online-timer';

type Mode = 'countdown' | 'stopwatch';

const pad = (n: number): string => String(n).padStart(2, '0');

const fmtClock = (totalSeconds: number): string => {
  const h = Math.floor(totalSeconds / 3600);
  const m = Math.floor((totalSeconds % 3600) / 60);
  const s = totalSeconds % 60;
  return h > 0 ? `${pad(h)}:${pad(m)}:${pad(s)}` : `${pad(m)}:${pad(s)}`;
};

const fmtStopwatch = (ms: number): string => {
  const total = Math.floor(ms / 10);
  const cs = total % 100;
  const s = Math.floor(total / 100) % 60;
  const m = Math.floor(total / 6000);
  return `${pad(m)}:${pad(s)}.${pad(cs)}`;
};

const chime = () => {
  try {
    const Ctx = window.AudioContext;
    if (!Ctx) {
      return;
    }
    const ctx = new Ctx();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.frequency.value = 880;
    gain.gain.setValueAtTime(0.001, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.2, ctx.currentTime + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.8);
    osc.start();
    osc.stop(ctx.currentTime + 0.8);
  } catch {
    // no audio
  }
};

const inputClass =
  'w-20 rounded-xl border border-line bg-surface px-3 py-2 text-center text-[15px] text-ink shadow-soft transition-all focus:border-brand focus:outline-none';
const btnPrimary =
  'inline-flex items-center justify-center rounded-full bg-brand px-8 py-2.5 text-[14px] font-medium text-white shadow-soft transition-all duration-150 hover:bg-brand-strong hover:shadow-card-hover';
const btnGhost =
  'inline-flex items-center justify-center rounded-full border border-line bg-surface px-6 py-2.5 text-[14px] font-medium text-ink shadow-soft transition-all duration-150 hover:border-line-strong hover:bg-surface-2';

export const OnlineTimer = () => {
  const [mode, setMode] = useState<Mode>('countdown');

  // Countdown state
  const [h, setH] = useState(0);
  const [m, setM] = useState(5);
  const [s, setS] = useState(0);
  const [remaining, setRemaining] = useState<number | null>(null);
  const [cdRunning, setCdRunning] = useState(false);

  // Stopwatch state
  const [elapsed, setElapsed] = useState(0);
  const [swRunning, setSwRunning] = useState(false);
  const [laps, setLaps] = useState<number[]>([]);
  const startRef = useRef(0);
  const baseRef = useRef(0);

  useEffect(() => {
    if (mode !== 'countdown' || !cdRunning) {
      return;
    }
    const id = setInterval(() => {
      setRemaining((prev) => {
        if (prev === null) {
          return prev;
        }
        if (prev <= 1) {
          chime();
          setCdRunning(false);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(id);
  }, [mode, cdRunning]);

  useEffect(() => {
    if (mode !== 'stopwatch' || !swRunning) {
      return;
    }
    startRef.current = Date.now();
    const id = setInterval(() => {
      setElapsed(baseRef.current + (Date.now() - startRef.current));
    }, 50);
    return () => clearInterval(id);
  }, [mode, swRunning]);

  const startCountdown = () => {
    const total = h * 3600 + m * 60 + s;
    if (remaining === null || remaining === 0) {
      if (total <= 0) {
        return;
      }
      setRemaining(total);
    }
    setCdRunning(true);
    trackEvent('tool_used', { slug: SLUG, action: 'countdown_start' });
  };
  const pauseCountdown = () => setCdRunning(false);
  const resetCountdown = () => {
    setCdRunning(false);
    setRemaining(null);
  };

  const toggleStopwatch = () => {
    if (swRunning) {
      baseRef.current += Date.now() - startRef.current;
      setSwRunning(false);
    } else {
      setSwRunning(true);
      trackEvent('tool_used', { slug: SLUG, action: 'stopwatch_start' });
    }
  };
  const resetStopwatch = () => {
    setSwRunning(false);
    setElapsed(0);
    baseRef.current = 0;
    setLaps([]);
  };
  const addLap = () => setLaps((prev) => [elapsed, ...prev]);

  const tabClass = (active: boolean) =>
    `inline-flex flex-1 items-center justify-center rounded-full px-5 py-2 text-[14px] font-medium transition-all duration-150 ${
      active ? 'bg-brand text-white shadow-soft' : 'border border-line bg-surface text-ink hover:bg-surface-2'
    }`;

  const display = remaining ?? h * 3600 + m * 60 + s;

  return (
    <div className="rounded-3xl border border-line bg-surface p-7 shadow-card sm:p-10">
      <div className="flex gap-2">
        <button type="button" onClick={() => setMode('countdown')} className={tabClass(mode === 'countdown')}>
          Countdown
        </button>
        <button type="button" onClick={() => setMode('stopwatch')} className={tabClass(mode === 'stopwatch')}>
          Stopwatch
        </button>
      </div>

      {mode === 'countdown' ? (
        <>
          {remaining === null ? (
            <div className="mt-8 flex items-end justify-center gap-3">
              <label className="text-center text-[12px] text-ink-4">
                Hours
                <input type="number" min="0" max="99" value={h} onChange={(e) => setH(Math.max(0, Number(e.target.value) || 0))} className={`${inputClass} mt-1 block`} />
              </label>
              <label className="text-center text-[12px] text-ink-4">
                Minutes
                <input type="number" min="0" max="59" value={m} onChange={(e) => setM(Math.max(0, Number(e.target.value) || 0))} className={`${inputClass} mt-1 block`} />
              </label>
              <label className="text-center text-[12px] text-ink-4">
                Seconds
                <input type="number" min="0" max="59" value={s} onChange={(e) => setS(Math.max(0, Number(e.target.value) || 0))} className={`${inputClass} mt-1 block`} />
              </label>
            </div>
          ) : (
            <div className="py-10 text-center text-[72px] font-bold tabular-nums leading-none tracking-tight text-ink">
              {fmtClock(display)}
            </div>
          )}
          <div className="mt-8 flex justify-center gap-3">
            <button type="button" onClick={cdRunning ? pauseCountdown : startCountdown} className={btnPrimary}>
              {cdRunning ? 'Pause' : 'Start'}
            </button>
            <button type="button" onClick={resetCountdown} className={btnGhost}>
              Reset
            </button>
          </div>
        </>
      ) : (
        <>
          <div className="py-10 text-center text-[72px] font-bold tabular-nums leading-none tracking-tight text-ink">
            {fmtStopwatch(elapsed)}
          </div>
          <div className="flex justify-center gap-3">
            <button type="button" onClick={toggleStopwatch} className={btnPrimary}>
              {swRunning ? 'Pause' : 'Start'}
            </button>
            <button type="button" onClick={swRunning ? addLap : resetStopwatch} className={btnGhost}>
              {swRunning ? 'Lap' : 'Reset'}
            </button>
          </div>
          {laps.length > 0 ? (
            <ul className="mx-auto mt-6 max-w-xs divide-y divide-line border-t border-line">
              {laps.map((lap, i) => (
                <li key={`${i}-${lap}`} className="flex justify-between py-2 text-[13px] text-ink-3">
                  <span>Lap {laps.length - i}</span>
                  <span className="font-mono text-ink">{fmtStopwatch(lap)}</span>
                </li>
              ))}
            </ul>
          ) : null}
        </>
      )}
    </div>
  );
};
