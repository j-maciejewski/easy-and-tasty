import { useEffect, useRef, useState } from "react";

export type CookTimer = {
  id: number;
  label: string;
  seconds: number;
  /** Set while running; timers count against the clock, not ticks */
  endsAt: number | null;
  /** Milliseconds left while paused */
  remaining: number;
  done: boolean;
};

/** Three short beeps, twice. Web Audio needs no asset and no dependency. */
function playChime(context: AudioContext) {
  const start = context.currentTime + 0.05;

  for (let index = 0; index < 6; index++) {
    const at = start + index * 0.28 + (index >= 3 ? 0.5 : 0);
    const oscillator = context.createOscillator();
    const gain = context.createGain();
    oscillator.type = "sine";
    oscillator.frequency.value = 880;
    gain.gain.setValueAtTime(0, at);
    gain.gain.linearRampToValueAtTime(0.3, at + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.001, at + 0.2);
    oscillator.connect(gain).connect(context.destination);
    oscillator.start(at);
    oscillator.stop(at + 0.22);
  }
}

const remainingMs = (timer: CookTimer, now: number) =>
  timer.endsAt === null ? timer.remaining : Math.max(0, timer.endsAt - now);

export function useTimers({ onDone }: { onDone: (timer: CookTimer) => void }) {
  const [timers, setTimers] = useState<CookTimer[]>([]);
  const [now, setNow] = useState(() => Date.now());
  const audioRef = useRef<AudioContext | null>(null);
  const nextId = useRef(1);
  const isRunning = timers.some((timer) => timer.endsAt !== null);

  useEffect(() => {
    if (!isRunning) return;

    const tick = () => setNow(Date.now());
    tick();
    const interval = window.setInterval(tick, 250);
    document.addEventListener("visibilitychange", tick);

    return () => {
      window.clearInterval(interval);
      document.removeEventListener("visibilitychange", tick);
    };
  }, [isRunning]);

  useEffect(() => {
    const finished = timers.filter(
      (timer) => timer.endsAt !== null && timer.endsAt <= now,
    );
    if (finished.length === 0) return;

    setTimers((current) =>
      current.map((timer) =>
        finished.some(({ id }) => id === timer.id)
          ? { ...timer, endsAt: null, remaining: 0, done: true }
          : timer,
      ),
    );

    if (audioRef.current) playChime(audioRef.current);
    navigator.vibrate?.([200, 100, 200]);
    for (const timer of finished) onDone(timer);
  }, [now, timers, onDone]);

  // Browsers only allow audio that a user gesture unlocked, so the context is
  // created or resumed by the click that starts a timer
  const unlockAudio = () => {
    const AudioContextClass =
      window.AudioContext ??
      (window as unknown as { webkitAudioContext?: typeof AudioContext })
        .webkitAudioContext;
    if (!AudioContextClass) return;
    audioRef.current ??= new AudioContextClass();
    void audioRef.current.resume();
  };

  // Cleared too: effects re-run when React shows a hidden page again, and a
  // closed context can't be resumed
  useEffect(
    () => () => {
      void audioRef.current?.close();
      audioRef.current = null;
    },
    [],
  );

  return {
    timers: timers.map((timer) => ({
      ...timer,
      remainingSeconds: remainingMs(timer, now) / 1000,
    })),
    start: (label: string, seconds: number) => {
      unlockAudio();
      const startedAt = Date.now();
      setNow(startedAt);
      setTimers((current) => [
        ...current,
        {
          id: nextId.current++,
          label,
          seconds,
          endsAt: startedAt + seconds * 1000,
          remaining: seconds * 1000,
          done: false,
        },
      ]);
    },
    toggle: (id: number) => {
      unlockAudio();
      const at = Date.now();
      setNow(at);
      setTimers((current) =>
        current.map((timer) => {
          if (timer.id !== id || timer.done) return timer;
          // Already at zero: leave it running so the finish effect chimes and marks it done
          if (timer.endsAt !== null && timer.endsAt <= at) return timer;
          return timer.endsAt === null
            ? { ...timer, endsAt: at + timer.remaining }
            : { ...timer, endsAt: null, remaining: remainingMs(timer, at) };
        }),
      );
    },
    remove: (id: number) =>
      setTimers((current) => current.filter((timer) => timer.id !== id)),
  };
}
