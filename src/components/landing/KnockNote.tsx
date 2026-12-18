'use client';
/** "Knock the first one": a taped note in the hero. Tap it and the dominoes fall in turn. */
import { useState } from 'react';
import styles from './Landing.module.css';

const DOMINOES = ['#fd6a42', '#ec9241', '#f8c551', '#111312', '#111312'];

export function KnockNote() {
  const [down, setDown] = useState(false);
  return (
    <div className={styles.noteWrap}>
      <p className={styles.noteHint} aria-hidden="true">
        {down ? 'again?' : 'click to knock'}
      </p>
      <svg className={styles.noteArrow} width="110" height="70" viewBox="0 0 110 70" aria-hidden="true">
        <path d="M5 5 C 20 40, 60 55, 100 50" />
        <path d="M90 42 l12 8 -12 7" />
      </svg>
      <button
        type="button"
        className={styles.note}
        aria-pressed={down}
        aria-label={down ? 'Stand the dominoes back up' : 'Knock the first domino'}
        onClick={() => setDown((d) => !d)}
      >
        <span className={styles.tape} aria-hidden="true" />
        <span className={`${styles.micro} ${styles.grey}`}>Mini lab · 01</span>
        <span className={styles.noteTitle}>{down ? 'Knocked on.' : 'Knock the first one.'}</span>
        <span className={styles.dominoes} data-down={down} aria-hidden="true">
          {DOMINOES.map((c, i) => (
            <i key={i} style={{ background: c, transitionDelay: `${(down ? i : DOMINOES.length - 1 - i) * 0.11}s` }} />
          ))}
        </span>
        <span className={`${styles.micro} ${styles.grey} ${styles.noteLabels}`} aria-hidden="true">
          <span>Energy</span>
          <span>Costs</span>
          <span>Profit</span>
        </span>
      </button>
    </div>
  );
}
