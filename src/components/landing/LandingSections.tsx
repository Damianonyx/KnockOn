/**
 * Everything below the landing hero: a "lab bench" of taped notes, thin rules and
 * small uppercase labels. The hero itself (KnockyHero) is untouched.
 */
import { Caveat } from 'next/font/google';
import Link from 'next/link';
import { EnergyLab } from './EnergyLab';
import { KnockySolid } from './KnockySolid';
import styles from './LandingSections.module.css';

const hand = Caveat({ weight: ['500', '700'], subsets: ['latin'], display: 'swap', variable: '--font-hand' });

const CHAIN = [
  { k: '01 · Shock', v: '+£200', d: 'Energy rises from £400 to £600 a month.', tile: styles.tileCoral },
  { k: '02 · Costs', v: '£4,500', d: 'Total costs. B14 = B12 + B13.', tile: styles.tileOrange },
  { k: '03 · Profit', v: '£500', d: 'Down from £700. B15 = B11 − B14.', tile: styles.tileGold },
  { k: '04 · Break-even', v: '834', d: 'Units a month to cover costs, up from 767.', tile: styles.tileInk },
];

const RULES = [
  {
    t: 'The spreadsheet does the maths.',
    d: 'Univer calculates every figure, in your browser as you type and again on the server when you save. Tap any result for its formula and inputs.',
  },
  {
    t: 'We never guess your customers.',
    d: 'Change a price and you enter the sales you expect. KnockOn records it as your assumption and shows it wherever the result appears.',
  },
  {
    t: 'The baseline stays put.',
    d: 'The first shock freezes your starting point, so every comparison is fair and nothing you try overwrites anything else.',
  },
];

const FAQ = [
  { q: 'Do I need an account?', a: 'No. Projects are private to your browser. Nobody else can open them, even with the link.' },
  { q: 'Can I use my own figures?', a: 'Yes. Choose Blank and every input starts at zero. The demo bakery is fictional and always labelled.' },
  { q: 'Does it predict demand?', a: 'No. Sales after a price change are your estimate, and sales ranges are hypothetical, not forecasts.' },
  { q: 'What does Ling do?', a: 'Ling 3.2 Flash explains a saved scenario in plain English. It never calculates, changes figures or decides.' },
  { q: 'Can I take it with me?', a: 'Print any scenario or analysis report, or save it as a PDF. Excel appears when the export service is on.' },
  { q: 'Is it financial advice?', a: 'No. KnockOn shows the consequences of the figures you enter. The decision stays with you.' },
];

function Head({ n, title, children }: { n: string; title: [string, string]; children?: React.ReactNode }) {
  return (
    <div className={styles.secHead}>
      <p className={styles.num}>{n}</p>
      <div>
        <h2 className={styles.h2}>
          {title[0]}
          <br />
          {title[1]}
        </h2>
        {children && <p className={styles.lede}>{children}</p>}
      </div>
    </div>
  );
}

export function LandingSections() {
  return (
    <div className={`${styles.bench} ${hand.variable}`}>
      <section id="how" className={styles.section} aria-label="One change">
        <Head n="01 — One change" title={['Raise one bill.', 'Watch it travel.']}>
          Drag the energy bill on the note. The receipt beside it shows what the app&apos;s spreadsheet calculates, with
          the formula one tap away in the real thing.
        </Head>
        <EnergyLab />
      </section>

      <section className={styles.section} aria-label="The knock-on">
        <Head n="02 — The knock-on" title={['One change.', 'Four dominoes.']}>
          KnockOn follows a change all the way through. No black box: each step is a cell you can inspect.
        </Head>
        <ol className={styles.chain}>
          {CHAIN.map((c) => (
            <li key={c.k}>
              <span className={`${styles.tile} ${c.tile}`} aria-hidden="true" />
              <p className={styles.micro}>{c.k}</p>
              <p className={styles.chainValue}>{c.v}</p>
              <p className={styles.chainNote}>{c.d}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className={styles.section} aria-label="Respond">
        <Head n="03 — Respond" title={['Try a response.', 'Keep them all.']}>
          Every response is its own scenario, pinned next to the others. Change the price with your own sales estimate,
          or switch supplier, then compare.
        </Head>
        <div className={styles.pinBoard}>
          <article className={`${styles.paper} ${styles.tiltL}`}>
            <span className={styles.tape} aria-hidden="true" />
            <p className={styles.micro}>Baseline · frozen</p>
            <p className={styles.pinValue}>£700</p>
            <p className={styles.micro}>profit a month</p>
          </article>
          <article className={`${styles.paper} ${styles.tiltR} ${styles.dropA}`}>
            <span className={styles.tape} aria-hidden="true" />
            <p className={styles.micro}>Shock · energy £600</p>
            <p className={styles.pinValue}>£500</p>
            <p className={`${styles.micro} ${styles.neg}`}>−£200 vs baseline</p>
          </article>
          <article className={`${styles.paper} ${styles.tiltL} ${styles.paperGoldTop}`}>
            <p className={styles.micro}>Response · price £5.50</p>
            <p className={styles.pinValue}>£825</p>
            <p className={`${styles.micro} ${styles.pos}`}>+£125 vs baseline</p>
            <p className={styles.hand}>…if I still sell 950. My estimate, not a guess.</p>
          </article>
          <article className={`${styles.paper} ${styles.tiltR} ${styles.dropB}`}>
            <span className={styles.tape} aria-hidden="true" />
            <p className={styles.micro}>Response · new supplier</p>
            <p className={styles.pinValue}>£600</p>
            <p className={`${styles.micro} ${styles.neg}`}>−£100 vs baseline</p>
          </article>
        </div>
        <article className={`${styles.paper} ${styles.explain}`}>
          <p className={styles.micro}>✦ Explain · Ling 3.2 Flash</p>
          <p className={styles.handLarge}>
            “Profit is £825 (B15 = B11 − B14). The higher price adds 50p on each of 950 units. Sales are your estimate.”
          </p>
          <p className={styles.micro}>It explains. It never calculates or decides.</p>
        </article>
      </section>

      <section className={styles.section} aria-label="House rules">
        <Head n="04 — House rules" title={['Three rules.', 'No exceptions.']} />
        <ol className={styles.rules}>
          {RULES.map((r, i) => (
            <li key={r.t}>
              <span className={styles.num}>{String(i + 1).padStart(2, '0')}</span>
              <h3>{r.t}</h3>
              <p>{r.d}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className={styles.section} aria-label="Questions">
        <Head n="05 — Questions" title={['Pinned', 'questions.']} />
        <div className={styles.faq}>
          {FAQ.map((f, i) => (
            <article key={f.q} className={`${styles.paper} ${i % 2 ? styles.tiltR : styles.tiltL}`}>
              <span className={styles.tape} aria-hidden="true" />
              <p className={styles.micro}>Q · {String(i + 1).padStart(2, '0')}</p>
              <h3 className={styles.q}>{f.q}</h3>
              <p className={styles.a}>{f.a}</p>
            </article>
          ))}
        </div>
        <Link href="/docs" className={styles.docsLink}>
          Read the full documentation ↗
        </Link>
      </section>

      <section className={styles.final} aria-label="Open the lab">
        <div className={styles.finalInner}>
        <div className={styles.finalMeta}>
          <span>No sign-up</span>
          <span>Fictional demo figures</span>
          <span>Not financial advice</span>
        </div>
        <h2 className={styles.finalTitle}>
          Go on.
          <br />
          Knock.
        </h2>
        <div className={styles.finalCtas}>
          <Link href="/projects" className={styles.btnGold}>
            Open the lab →
          </Link>
          <Link href="/docs" className={styles.btnLine}>
            Read the docs
          </Link>
        </div>
        <div className={styles.finalKnocky}>
          <KnockySolid size={150} />
        </div>
        </div>
      </section>

      <footer className={styles.footer}>
        <span>KnockOn — ©2026</span>
        <span>Univer · Ling 3.2 Flash · Next.js · Neon</span>
        <span className={styles.footerLinks}>
          <Link href="/projects">Open app</Link>
          <Link href="/docs">Docs</Link>
          <a href="https://github.com/Damianonyx/KnockOn" rel="noopener">GitHub</a>
        </span>
      </footer>
    </div>
  );
}
