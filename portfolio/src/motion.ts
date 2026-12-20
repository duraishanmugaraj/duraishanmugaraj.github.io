import { useEffect, useRef, useState } from 'react'

export const reducedMotion = () => matchMedia('(prefers-reduced-motion: reduce)').matches
const finePointer = () => matchMedia('(hover: hover) and (pointer: fine)').matches

/**
 * One rAF-throttled scroll loop for everything scroll-linked:
 * --sy on .hero (parallax), --progress on <html> (header line), --tl on .timeline (rail fill, lit dots).
 */
export function useScrollEffects() {
  useEffect(() => {
    const root = document.documentElement
    const hero = document.querySelector<HTMLElement>('.hero')
    const timeline = document.querySelector<HTMLElement>('.timeline')
    const roles = timeline ? [...timeline.querySelectorAll<HTMLElement>('.role')] : []
    const still = reducedMotion()
    let frame = 0

    const update = () => {
      frame = 0
      const y = scrollY
      const max = root.scrollHeight - innerHeight
      root.style.setProperty('--progress', max > 0 ? (y / max).toFixed(4) : '0')

      if (hero && !still) hero.style.setProperty('--sy', Math.min(y, hero.offsetHeight).toFixed(1))

      if (timeline) {
        const r = timeline.getBoundingClientRect()
        // The rail runs from 24px to the last role's dot, so the fill ends on a dot.
        const railEnd = (roles.at(-1)?.offsetTop ?? r.height - 24) + 24
        timeline.style.setProperty('--end', `${(r.height - railEnd).toFixed(1)}px`)
        const rail = Math.max(railEnd - 24, 1)
        const filled = still ? r.height : Math.min(Math.max(innerHeight * 0.62 - r.top, 0), r.height)
        timeline.style.setProperty('--tl', Math.min(Math.max(filled - 24, 0) / rail, 1).toFixed(4))
        for (const role of roles) role.classList.toggle('lit', role.offsetTop + 24 <= filled)
      }
    }
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }

    update()
    addEventListener('scroll', onScroll, { passive: true })
    addEventListener('resize', onScroll)
    return () => {
      cancelAnimationFrame(frame)
      removeEventListener('scroll', onScroll)
      removeEventListener('resize', onScroll)
    }
  }, [])
}

/** Spotlight over the hero grid and tilt on [data-tilt] cards. Mouse and trackpad only. */
export function usePointerEffects() {
  useEffect(() => {
    if (!finePointer() || reducedMotion()) return
    const hero = document.querySelector<HTMLElement>('.hero')
    const grid = document.querySelector<HTMLElement>('.hero-grid')
    const cards = [...document.querySelectorAll<HTMLElement>('[data-tilt]')]

    const spot = (e: PointerEvent) => {
      if (!grid) return
      const r = grid.getBoundingClientRect()
      grid.style.setProperty('--mx', `${e.clientX - r.left}px`)
      grid.style.setProperty('--my', `${e.clientY - r.top}px`)
      grid.style.setProperty('--spot', '1')
    }
    const unspot = () => grid?.style.setProperty('--spot', '0')

    const tilt = (e: PointerEvent) => {
      const el = e.currentTarget as HTMLElement
      const r = el.getBoundingClientRect()
      const px = (e.clientX - r.left) / r.width
      const py = (e.clientY - r.top) / r.height
      const max = Number(el.dataset.tilt) || 3
      el.style.setProperty('--ry', `${((px - 0.5) * 2 * max).toFixed(2)}deg`)
      el.style.setProperty('--rx', `${((0.5 - py) * 2 * max).toFixed(2)}deg`)
      el.style.setProperty('--gx', `${(px * 100).toFixed(1)}%`)
      el.style.setProperty('--gy', `${(py * 100).toFixed(1)}%`)
      el.classList.add('tilting')
    }
    const untilt = (e: PointerEvent) => {
      const el = e.currentTarget as HTMLElement
      el.style.setProperty('--rx', '0deg')
      el.style.setProperty('--ry', '0deg')
      el.classList.remove('tilting')
    }

    hero?.addEventListener('pointermove', spot)
    hero?.addEventListener('pointerleave', unspot)
    for (const c of cards) {
      c.addEventListener('pointermove', tilt)
      c.addEventListener('pointerleave', untilt)
    }
    return () => {
      hero?.removeEventListener('pointermove', spot)
      hero?.removeEventListener('pointerleave', unspot)
      for (const c of cards) {
        c.removeEventListener('pointermove', tilt)
        c.removeEventListener('pointerleave', untilt)
      }
    }
  }, [])
}

/** True once the element has scrolled into view. */
export function useSeenOnce<T extends Element>(threshold = 0.35) {
  const ref = useRef<T>(null)
  const [seen, setSeen] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el || seen) return
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setSeen(true)
          io.disconnect()
        }
      },
      { threshold },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [seen, threshold])
  return [ref, seen] as const
}
