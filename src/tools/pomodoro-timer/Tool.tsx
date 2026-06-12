'use client';

import { useEffect, useRef, useState } from 'react';
import { trackEvent } from '@/utils/analytics';

const SLUG = 'pomodoro-timer';

type Phase = 'work' | 'short' | 'long';

const LENGTHS: Record<Phase, number> = { work: 25 * 60, short: 5 * 60, long: 15 * 60 };
const LABELS: Record<Phase, string> = { work: 'Focus', short: 'Short break', long: 'Long break' };

const format = (seconds: number): string => {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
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
    // Audio not available — silently skip the chime.
  }
};

export const PomodoroTimer = () => {
  const [phase, setPhase] = useState<Phase>('work');
  const [remaining, setRemaining] = useState(LENGTHS.work);
  const [running, setRunning] = useState(false);
  const [completed, setCompleted] = useState(0);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    if (!running) {
      return;
    }
    intervalRef.current = setInterval(() => {
      setRemaining((prev) => {
        if (prev <= 1) {
          chime();
          setRunning(false);
          if (phase === 'work') {
            setCompleted((c) => c + 1);
          }
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [running, phase]);

  const switchPhase = (next: Phase) => {
    setRunning(false);
    setPhase(next);
    setRemaining(LENGTHS[next]);
  };

  const toggle = () => {
    if (remaining === 0) {
      setRemaining(LENGTHS[phase]);
    }
    setRunning((r) => !r);
    trackEvent('tool_used', { slug: SLUG, action: running ? 'pause' : 'start' });
  };

  const reset = () => {
    setRunning(false);
    setRemaining(LENGTHS[phase]);
  };

  const tabClass = (active: boolean) =>
    `inline-flex flex-1 items-center justify-center rounded-full px-4 py-2 text-[13px] font-medium transition-all duration-150 ${
      active ? 'bg-brand text-white shadow-soft' : 'border border-line bg-surface text-ink hover:bg-surface-2'
    }`;

  return (
    <div className="rounded-3xl border border-line bg-surface p-7 shadow-card sm:p-10">
      <div className="flex gap-2">
        {(['work', 'short', 'long'] as Phase[]).map((p) => (
          <button key={p} type="button" onClick={() => switchPhase(p)} className={tabClass(phase === p)}>
            {LABELS[p]}
          </button>
        ))}
      </div>

      <div className="py-10 text-center">
        <div className="text-[72px] font-bold tabular-nums leading-none tracking-tight text-ink">{format(remaining)}</div>
        <div className="mt-3 text-[13px] text-ink-4">{LABELS[phase]} · {completed} focus session{completed === 1 ? '' : 's'} done</div>
      </div>

      <div className="flex justify-center gap-3">
        <button
          type="button"
          onClick={toggle}
          className="inline-flex items-center justify-center rounded-full bg-brand px-8 py-2.5 text-[14px] font-medium text-white shadow-soft transition-all duration-150 hover:bg-brand-strong hover:shadow-card-hover"
        >
          {running ? 'Pause' : 'Start'}
        </button>
        <button
          type="button"
          onClick={reset}
          className="inline-flex items-center justify-center rounded-full border border-line bg-surface px-6 py-2.5 text-[14px] font-medium text-ink shadow-soft transition-all duration-150 hover:border-line-strong hover:bg-surface-2"
        >
          Reset
        </button>
      </div>
    </div>
  );
};
