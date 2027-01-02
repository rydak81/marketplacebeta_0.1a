'use client'

import Link from 'next/link'
import { useEffect, useRef, useState, type KeyboardEvent } from 'react'
import { ArrowLeft, ArrowRight, Pause, Play } from 'lucide-react'
import type { HomepageAnalysisCard } from '@/lib/homepage-latest'
import styles from './homepage-feature.module.css'

const ROTATE_MS = 9000

export function HomepageLatestAnalysis({ articles }: { articles: HomepageAnalysisCard[] }) {
  const region = useRef<HTMLElement>(null)
  const touch = useRef<{ x: number; y: number } | null>(null)
  const suppressClickUntil = useRef(0)
  const [index, setIndex] = useState(0)
  const [playing, setPlaying] = useState(false)
  const [hovered, setHovered] = useState(false)
  const [visible, setVisible] = useState(true)
  const count = articles.length
  const active = count ? index % count : 0

  useEffect(() => {
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
    const preference = () => setPlaying(!motion.matches)
    preference()
    motion.addEventListener('change', preference)
    return () => motion.removeEventListener('change', preference)
  }, [])

  useEffect(() => {
    let inView = true
    const update = () => setVisible(inView && !document.hidden)
    update()
    document.addEventListener('visibilitychange', update)
    const observer = typeof IntersectionObserver === 'undefined' ? null : new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting
      update()
    })
    if (region.current) observer?.observe(region.current)
    return () => {
      observer?.disconnect()
      document.removeEventListener('visibilitychange', update)
    }
  }, [count])

  useEffect(() => {
    if (count < 2 || !playing || hovered || !visible) return
    const id = window.setInterval(() => setIndex(i => (i + 1) % count), ROTATE_MS)
    return () => window.clearInterval(id)
  }, [count, playing, hovered, visible])

  function step(direction: number) {
    setPlaying(false)
    setIndex(i => (i + direction + count) % count)
  }

  function navigate(event: KeyboardEvent<HTMLElement>) {
    if (count < 2 || event.altKey || event.ctrlKey || event.metaKey) return
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault()
      // Keep keyboard focus on a visible control when the active link changes.
      region.current?.querySelector<HTMLButtonElement>(event.key === 'ArrowLeft' ? '[data-prev]' : '[data-next]')?.focus()
      step(event.key === 'ArrowLeft' ? -1 : 1)
    }
  }

  if (!count) return null
  return <section ref={region} className={styles.feature} aria-labelledby="homepage-latest-analysis" aria-roledescription="carousel"
    onKeyDown={navigate} onPointerEnter={e => setHovered(e.pointerType === 'mouse')} onPointerLeave={() => setHovered(false)}
    onFocusCapture={e => { if (e.target.matches(':focus-visible')) setPlaying(false) }}>
    <div className="mx-auto site-width px-4 sm:px-6">
      <div className={styles.sectionHead}>
        <h1 id="homepage-latest-analysis">Featured research</h1>
        <Link href="/intelligence/analysis">All analysis <ArrowRight size={16} aria-hidden="true" /></Link>
      </div>
      <div className={styles.featureFrame}>
        <div className={styles.stage}
          onTouchStart={e => { touch.current = e.touches.length === 1 ? { x: e.touches[0].clientX, y: e.touches[0].clientY } : null }}
          onTouchCancel={() => { touch.current = null }}
          onTouchEnd={e => {
            const start = touch.current
            touch.current = null
            if (!start || !e.changedTouches.length || count < 2) return
            const dx = e.changedTouches[0].clientX - start.x
            const dy = e.changedTouches[0].clientY - start.y
            if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.5) {
              suppressClickUntil.current = Date.now() + 450
              step(dx < 0 ? 1 : -1)
            }
          }}
          onClickCapture={e => { if (Date.now() < suppressClickUntil.current) { e.preventDefault(); e.stopPropagation() } }}>
          {articles.map((a, i) => <div key={a.slug} className={styles.slide} data-active={active === i}
            role="group" aria-roledescription="slide" aria-label={`${i + 1} of ${count}`} aria-hidden={active !== i}>
            <Link href={a.href} tabIndex={active === i ? 0 : -1} className={styles.story}>
              {a.cover && <img className={styles.cover} src={a.cover.src} alt={a.cover.alt} width={1280} height={670}
                loading={i === 0 ? 'eager' : 'lazy'} fetchPriority={i === 0 ? 'high' : 'auto'} />}
              <div className={styles.storyBody}>
                <time dateTime={a.date}>{a.dateLabel}</time>
                <h2>{a.title}</h2>
                <p>{a.summary}</p>
                <span className={styles.read}>Read the article <ArrowRight size={17} aria-hidden="true" /></span>
              </div>
            </Link>
          </div>)}
        </div>
        {count > 1 && <div className={styles.controls}>
          <button type="button" onClick={() => setPlaying(value => !value)} aria-label={playing ? 'Pause rotation' : 'Start rotation'}>
            {playing ? <Pause size={15} aria-hidden="true" /> : <Play size={15} aria-hidden="true" />}
            <span>{playing ? 'Pause' : 'Play'}</span>
          </button>
          <span className={styles.progress} aria-hidden="true">{articles.map((a,i) => <i key={a.slug} data-current={active === i} />)}</span>
          <span className={styles.position} aria-live={playing ? 'off' : 'polite'} aria-atomic="true">{active + 1} / {count}</span>
          <button data-prev type="button" onClick={() => step(-1)} aria-label="Previous article"><ArrowLeft size={19} /></button>
          <button data-next type="button" onClick={() => step(1)} aria-label="Next article"><ArrowRight size={19} /></button>
        </div>}
      </div>
    </div>
  </section>
}
