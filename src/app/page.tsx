import { Gloock, Inter } from 'next/font/google';
import Link from 'next/link';
import { KnockyHero } from '@/components/landing/KnockyHero';
import { LandingSections } from '@/components/landing/LandingSections';
import styles from '@/components/landing/Landing.module.css';

const serif = Gloock({ weight: '400', subsets: ['latin'], display: 'swap', variable: '--font-serif' });
const sans = Inter({ subsets: ['latin'], display: 'swap', variable: '--font-sans' });

export default function Landing() {
  return (
    <main className={`${styles.page} ${sans.className} ${serif.variable}`}>
      <nav className={styles.nav} aria-label="Main">
        <Link href="/" className={styles.navBrand} aria-label="KnockOn home">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/knockon-mark.svg" alt="" width={26} height={19} />
          <span>KnockOn</span>
        </Link>
        <a href="#how">How it works</a>
        <Link href="/docs">Docs</Link>
        <Link href="/projects" className={styles.navApp}>
          Open app
        </Link>
      </nav>

      <KnockyHero />

      <LandingSections />
    </main>
  );
}
