import { Caveat, Inter } from 'next/font/google';
import Link from 'next/link';
import { KnockNote } from '@/components/landing/KnockNote';
import { KnockyHero } from '@/components/landing/KnockyHero';
import { LandingSections } from '@/components/landing/LandingSections';
import styles from '@/components/landing/Landing.module.css';
import { DOCS_URL } from '@/lib/docs';

const sans = Inter({ subsets: ['latin'], display: 'swap', variable: '--font-sans' });
const hand = Caveat({ weight: ['500', '700'], subsets: ['latin'], display: 'swap', variable: '--font-hand' });

const META = [
  ['An economics lab', 'for small businesses', 'and learners'],
  ['Calculated by', 'Univer · explained', 'by Ling 3.2 Flash'],
  ['Bakery template', 'no sign-up', 'fictional demo'],
  ['Private to', 'your browser', '©2026'],
];

export default function Landing() {
  return (
    <main className={`${styles.page} ${sans.className} ${hand.variable}`}>
      <nav className={styles.nav} aria-label="Main">
        <Link href="/" className={styles.navBrand} aria-label="KnockOn home">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/knockon-mark.svg" alt="" width={30} height={22} />
          <span>KnockOn</span>
        </Link>
        <div className={styles.navLinks}>
          <a href="#knock-on">How it works</a>
          <a href="#how">The lab</a>
          <a href={DOCS_URL}>Docs</a>
          <a href="#faq">FAQ</a>
        </div>
        <Link href="/projects" className={styles.navApp}>
          Open app →
        </Link>
      </nav>

      <header className={styles.hero}>
        <h1 className={styles.title}>
          KnockOn.{' '}
          <span className={styles.titleSub}>See what one change sets in motion.</span>
        </h1>

        <div className={styles.knocky}>
          <KnockyHero />
          <span className={styles.stamp} aria-hidden="true">
            KO
          </span>
        </div>

        <div className={styles.meta}>
          {META.map((lines) => (
            <p key={lines[0]}>
              {lines.map((l) => (
                <span key={l}>{l}</span>
              ))}
            </p>
          ))}
        </div>

        <a href="#how" className={styles.scroll} aria-label="Scroll to the lab">
          <span>01 / 07</span>
          <i aria-hidden="true">↓</i>
        </a>

        <div className={styles.intro}>
          <p className={styles.micro}>Model it. Shock it. Respond. Compare.</p>
          <p className={`${styles.micro} ${styles.grey}`}>
            Every figure is a spreadsheet formula. Every assumption is yours. Knocky just keeps you company.
          </p>
          <div className={styles.ctas}>
            <Link href="/projects" className={styles.btnInk}>
              Open the lab →
            </Link>
            <a href="#how" className={styles.btnLine}>
              Watch a knock-on
            </a>
          </div>
        </div>

        <KnockNote />

        <a href={`${DOCS_URL}/using-knockon/break-even-and-sensitivity`} className={styles.nowCard}>
          <span className={styles.nowIcon} aria-hidden="true">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/knocky/knock.svg" alt="" width={48} height={47} />
          </span>
          <span>
            <span className={`${styles.micro} ${styles.grey}`}>Now in the lab</span>
            <b>Break-even &amp; sales sensitivity</b>
          </span>
        </a>
      </header>

      <LandingSections />
    </main>
  );
}
