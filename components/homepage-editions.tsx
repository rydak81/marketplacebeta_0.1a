import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import styles from './homepage-feature.module.css'

export function HomepageEditions() {
  return <nav aria-label="Dossier and Open Intelligence" className={`mx-auto site-width px-4 sm:px-6 ${styles.editions}`}>
    <Link href="/intelligence/dossier" className={`${styles.promo} ${styles.dossier}`}>
      <img src="/images/home/dossier.webp" width={420} height={420} alt="" />
      <div>
        <span className={styles.kicker}>Intelligence dossier · Edition 1</span>
        <h2>The 2026 Margin Squeeze</h2>
        <span className={styles.action}>Read the dossier <ArrowUpRight size={16} /></span>
      </div>
    </Link>
    <Link href="/open-intelligence#connect" className={`${styles.promo} ${styles.mcp}`}>
      <img src="/images/home/open-intelligence.webp" width={420} height={420} alt="" />
      <div>
        <span className={styles.kicker}>Open Intelligence · Open source</span>
        <h2>Connect your AI to MarketplaceBeta</h2>
        <span className={styles.action}>Explore the public MCP server <ArrowUpRight size={16} /></span>
      </div>
    </Link>
  </nav>
}
