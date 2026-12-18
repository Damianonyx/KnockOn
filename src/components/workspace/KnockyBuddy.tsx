'use client';
/**
 * Knocky, alive in the workspace: his eyes follow the pointer (or the last tap
 * on a phone), he winces when an edit knocks profit down, cheers when it comes
 * back, nods when a save lands, and dozes off when nobody is around. Tapping
 * him asks Ling to explain the saved scenario, so he replaces the Explain
 * button. Reduced motion keeps him still; the caption always says what a tap
 * does.
 */
import { useCallback, useEffect, useRef, useState } from 'react';

export interface KnockEvent {
  id: number;
  /** Profit after the knock minus profit before it. */
  delta: number;
}

type Face = 'open' | 'happy' | 'squint';
type Mouth = 'smile' | 'grin' | 'o' | 'flat';

const VB = { x: 40, y: 30, w: 290, h: 400 };
const EYES = [140, 200] as const;
const EYE_Y = 188;
const SLEEP_AFTER_MS = 25_000;

export function KnockyBuddy({
  knock,
  savedTick,
  worried,
  blockedReason,
  thinking,
  onExplain,
}: {
  knock: KnockEvent | null;
  savedTick: number;
  /** Profit is below the baseline: Knocky keeps a worried brow. */
  worried: boolean;
  /** Why explaining is not possible right now (for example unsaved changes), or null. */
  blockedReason: string | null;
  thinking: boolean;
  onExplain: () => void;
}) {
  const svgRef = useRef<SVGSVGElement>(null);
  const pupils = useRef<(SVGCircleElement | null)[]>([]);
  const [face, setFace] = useState<Face>('open');
  const [mouth, setMouth] = useState<Mouth>('smile');
  const [move, setMove] = useState<'' | 'hit' | 'perk' | 'nod'>('');
  const [bubble, setBubble] = useState<string | null>(null);
  const [sparks, setSparks] = useState(0);
  const [blink, setBlink] = useState(0);
  const [sleepy, setSleepy] = useState(false);
  const lastActive = useRef(Date.now());
  const timers = useRef<number[]>([]);

  const later = (fn: () => void, ms: number) => {
    timers.current.push(window.setTimeout(fn, ms));
  };
  useEffect(() => () => timers.current.forEach((t) => window.clearTimeout(t)), []);

  const say = useCallback((text: string, ms = 1400) => {
    setBubble(text);
    later(() => setBubble((b) => (b === text ? null : b)), ms);
  }, []);

  const play = useCallback((kind: 'hit' | 'perk' | 'nod') => {
    setMove('');
    requestAnimationFrame(() => setMove(kind));
    later(() => setMove((m) => (m === kind ? '' : m)), 1000);
  }, []);

  // Eyes follow a point on the page.
  const lookAt = useCallback((px: number, py: number) => {
    const svg = svgRef.current;
    if (!svg) return;
    const r = svg.getBoundingClientRect();
    EYES.forEach((cx, i) => {
      const el = pupils.current[i];
      if (!el) return;
      const sx = r.left + ((cx - VB.x) / VB.w) * r.width;
      const sy = r.top + ((EYE_Y - VB.y) / VB.h) * r.height;
      const dx = px - sx;
      const dy = py - sy;
      const dist = Math.hypot(dx, dy) || 1;
      const m = Math.min(7, dist / 25);
      el.setAttribute('cx', String(cx + (dx / dist) * m));
      el.setAttribute('cy', String(EYE_Y + (dy / dist) * m * 0.85));
    });
  }, []);

  useEffect(() => {
    let frame = 0;
    let pending: PointerEvent | null = null;
    const wake = () => {
      lastActive.current = Date.now();
      setSleepy(false);
    };
    const onMove = (e: PointerEvent) => {
      wake();
      // A finger has no hover: on touch screens Knocky looks where you tap instead.
      if (e.pointerType === 'touch') return;
      pending = e;
      if (!frame)
        frame = requestAnimationFrame(() => {
          frame = 0;
          if (pending) lookAt(pending.clientX, pending.clientY);
        });
    };
    const onDown = (e: PointerEvent) => {
      wake();
      lookAt(e.clientX, e.clientY);
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('pointerdown', onDown, { passive: true });
    window.addEventListener('keydown', wake);
    const tick = window.setInterval(() => {
      if (Date.now() - lastActive.current > SLEEP_AFTER_MS) setSleepy(true);
      else setBlink((b) => b + 1);
    }, 4200);
    return () => {
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerdown', onDown);
      window.removeEventListener('keydown', wake);
      window.clearInterval(tick);
      cancelAnimationFrame(frame);
    };
  }, [lookAt]);

  // React to a knock-on: a loss makes him wince, a gain makes him jump.
  useEffect(() => {
    if (!knock || knock.delta === 0) return;
    lastActive.current = Date.now();
    setSleepy(false);
    if (knock.delta < 0) {
      setFace('squint');
      setMouth('o');
      play('hit');
      say('oof!');
    } else {
      setFace('happy');
      setMouth('grin');
      play('perk');
      setSparks((s) => s + 1);
      say('yes!');
    }
    later(() => {
      setFace('open');
      setMouth('smile');
    }, 1500);
  }, [knock, play, say]);

  useEffect(() => {
    if (!savedTick) return;
    play('nod');
    setBlink((b) => b + 1);
    say('saved ✓', 1300);
  }, [savedTick, play, say]);

  useEffect(() => {
    if (thinking) say('hmm…', 2400);
  }, [thinking, say]);

  const restingMouth: Mouth = mouth === 'smile' && worried ? 'flat' : mouth;

  return (
    <div className={`buddy${sleepy ? ' sleepy' : ''}`}>
      <button
        type="button"
        className="buddy-btn"
        aria-label="✦ Explain with Ling"
        aria-disabled={Boolean(blockedReason) || thinking}
        aria-describedby="explain-hint"
        onClick={() => {
          lastActive.current = Date.now();
          setSleepy(false);
          if (blockedReason) {
            say('save first!', 1600);
            return;
          }
          if (thinking) return;
          play('nod');
          onExplain();
        }}
      >
        {bubble && (
          <span className="buddy-bubble" aria-hidden>
            {bubble}
          </span>
        )}
        <svg ref={svgRef} viewBox={`${VB.x} ${VB.y} ${VB.w} ${VB.h}`} aria-hidden="true" focusable="false">
          <g className={`buddy-char ${move || 'breathe'}`}>
            <image href="/knocky/body.svg" x={VB.x} y={VB.y} width={VB.w} height={VB.h} />
            <path d="M98 250 Q64 286 80 330" stroke="#111312" strokeWidth="17" fill="none" strokeLinecap="round" />
            <path d="M246 264 Q276 294 262 328" stroke="#111312" strokeWidth="17" fill="none" strokeLinecap="round" />
            <defs>
              <clipPath id="buddy-eye-l">
                <ellipse cx="140" cy="186" rx="15" ry="18" />
              </clipPath>
              <clipPath id="buddy-eye-r">
                <ellipse cx="200" cy="186" rx="15" ry="18" />
              </clipPath>
            </defs>
            <g className="buddy-eyes" key={blink} style={{ opacity: face === 'open' ? 1 : 0 }}>
              <ellipse cx="140" cy="186" rx="15" ry="18" fill="#fff" stroke="#111312" strokeWidth="3.5" />
              <ellipse cx="200" cy="186" rx="15" ry="18" fill="#fff" stroke="#111312" strokeWidth="3.5" />
              <circle ref={(el) => { pupils.current[0] = el; }} cx="140" cy={EYE_Y} r="7" fill="#111312" />
              <circle ref={(el) => { pupils.current[1] = el; }} cx="200" cy={EYE_Y} r="7" fill="#111312" />
              <g clipPath="url(#buddy-eye-l)">
                <rect className="buddy-lid" x="120" y="166" width="40" height="20" fill="#9a9b97" />
              </g>
              <g clipPath="url(#buddy-eye-r)">
                <rect className="buddy-lid" x="180" y="166" width="40" height="20" fill="#9a9b97" />
              </g>
            </g>
            <g stroke="#111312" strokeWidth="7" fill="none" strokeLinecap="round" strokeLinejoin="round" style={{ opacity: face === 'happy' ? 1 : 0 }}>
              <path d="M126 190 q14 -20 28 0" />
              <path d="M186 190 q14 -20 28 0" />
            </g>
            <g stroke="#111312" strokeWidth="7" fill="none" strokeLinecap="round" strokeLinejoin="round" style={{ opacity: face === 'squint' ? 1 : 0 }}>
              <path d="M128 176 l20 10 l-20 10" />
              <path d="M212 176 l-20 10 l20 10" />
            </g>
            <g stroke="#111312" strokeWidth="6" strokeLinecap="round" style={{ opacity: worried && face === 'open' ? 1 : 0 }}>
              <path d="M126 160 l24 -8" />
              <path d="M214 160 l-24 -8" />
            </g>
            <ellipse cx="124" cy="212" rx="11" ry="6" fill="#fd6a42" opacity=".75" />
            <ellipse cx="216" cy="212" rx="11" ry="6" fill="#fd6a42" opacity=".75" />
            {restingMouth === 'smile' && <path d="M156 212 q14 13 28 0" stroke="#111312" strokeWidth="6" fill="none" strokeLinecap="round" />}
            {restingMouth === 'grin' && <path d="M152 210 q18 24 36 0 z" fill="#111312" />}
            {restingMouth === 'o' && <ellipse cx="170" cy="216" rx="8" ry="10" fill="#111312" />}
            {restingMouth === 'flat' && <path d="M158 216 q12 -5 24 0" stroke="#111312" strokeWidth="6" fill="none" strokeLinecap="round" />}
            <g key={sparks} className={sparks ? 'buddy-sparks' : 'buddy-sparks idle'} stroke="#fd6a42" strokeWidth="6" strokeLinecap="round">
              <path d="M70 120 l-18 -12" />
              <path d="M64 150 l-22 0" />
              <path d="M84 96 l-8 -18" />
              <path d="M300 120 l18 -12" />
              <path d="M306 150 l22 0" />
              <path d="M286 96 l8 -18" />
            </g>
          </g>
        </svg>
        {sleepy && (
          <span className="buddy-zz" aria-hidden>
            z z
          </span>
        )}
      </button>
      <span id="explain-hint" className="buddy-hint">
        {thinking ? 'Ling is reading…' : blockedReason ?? 'Tap me to explain'}
      </span>
    </div>
  );
}
