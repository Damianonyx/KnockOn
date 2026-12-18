'use client';
/**
 * The "raise one bill" mini lab on the landing page. The figures are the demo
 * bakery's results as the app's Univer spreadsheet calculates them, written out
 * here for three energy bills; the page does no business arithmetic of its own.
 */
import { useState } from 'react';
import styles from './LandingSections.module.css';

const STEPS = [
  { energy: '£400', fixed: '£2,300', total: '£4,300', profit: '£700', change: null, breakEven: 767 },
  { energy: '£600', fixed: '£2,500', total: '£4,500', profit: '£500', change: '−£200', breakEven: 834 },
  { energy: '£800', fixed: '£2,700', total: '£4,700', profit: '£300', change: '−£400', breakEven: 900 },
] as const;

export function EnergyLab() {
  const [step, setStep] = useState(1);
  const s = STEPS[step];
  return (
    <div className={styles.labBoard}>
      <div className={`${styles.paper} ${styles.tiltL}`}>
        <span className={styles.tape} aria-hidden="true" />
        <p className={styles.micro}>Mini lab · Corner Bakery</p>
        <label htmlFor="energy-lab" className={styles.noteTitle}>
          Monthly energy bill
        </label>
        <div className={styles.sliderVals} aria-hidden="true">
          {STEPS.map((x, i) => (
            <span key={x.energy} className={i === step ? styles.sliderOn : undefined}>
              {x.energy}
            </span>
          ))}
        </div>
        <input
          id="energy-lab"
          type="range"
          min={0}
          max={2}
          step={1}
          value={step}
          onChange={(e) => setStep(Number(e.target.value))}
          aria-valuetext={`${s.energy} a month`}
          className={styles.slider}
        />
        <p className={styles.micro}>Drag me</p>
      </div>

      <p className={styles.handNote} aria-hidden="true">
        try {s.energy === '£400' ? '£600' : s.energy === '£600' ? '£800' : '£400'} →
      </p>

      <div className={`${styles.paper} ${styles.tiltR} ${styles.receipt}`} aria-live="polite">
        <span className={styles.tape} aria-hidden="true" />
        <p className={styles.micro}>Receipt · calculated by Univer</p>
        <div className={styles.row}><span>Revenue <small>B11</small></span><b>£5,000</b></div>
        <div className={styles.row}><span>Ingredient costs <small>B12</small></span><b>£2,000</b></div>
        <div className={styles.row}><span>Fixed costs <small>B13</small></span><b className={step ? styles.up : undefined}>{s.fixed}{step ? ' ↑' : ''}</b></div>
        <div className={styles.row}><span>Total costs <small>B14</small></span><b>{s.total}</b></div>
        <div className={`${styles.row} ${styles.total}`}>
          <span>Profit</span>
          <span>
            {s.profit} {s.change && <em className={styles.neg}>{s.change}</em>}
          </span>
        </div>
        <p className={styles.micro}>B15 = B11 − B14</p>
      </div>

      <div className={`${styles.paper} ${styles.paperDark} ${styles.tiltL}`}>
        <span className={styles.tape} aria-hidden="true" />
        <p className={styles.microLight}>Needed to break even</p>
        <p className={styles.bigNumber}>{s.breakEven}</p>
        <p className={styles.microLight}>units a month{step ? ' · was 767' : ''}</p>
      </div>

      <div className={`${styles.paper} ${styles.tiltR} ${styles.wideNote}`}>
        <span className={`${styles.tape} ${styles.tapeGrey}`} aria-hidden="true" />
        <p className={styles.hand}>The baseline stays frozen, so every comparison starts from the same numbers.</p>
        <p className={styles.micro}>Illustrative figures from the fictional demo bakery</p>
      </div>
    </div>
  );
}
