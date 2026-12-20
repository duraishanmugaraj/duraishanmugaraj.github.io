import { useEffect, useState } from 'react'
import { reducedMotion } from './motion'

/** Counts the number inside a label like "$20K+" or "−50%" up from zero once `run` turns true. Single digits stay static. */
export function CountUp({ value, run, delay = 0 }: { value: string; run: boolean; delay?: number }) {
  const m = value.match(/^(\D*)(\d+)(.*)$/)
  const target = m ? Number(m[2]) : 0
  const [n, setN] = useState(() => (m && target >= 10 && !reducedMotion() ? 0 : target))

  useEffect(() => {
    if (!run || target < 10 || reducedMotion()) return
    let raf = 0
    const start = performance.now() + delay
    const dur = 1100
    const step = (now: number) => {
      const t = Math.min(Math.max((now - start) / dur, 0), 1)
      setN(Math.round(target * (1 - (1 - t) ** 3)))
      if (t < 1) raf = requestAnimationFrame(step)
    }
    raf = requestAnimationFrame(step)
    return () => cancelAnimationFrame(raf)
  }, [run, delay, target])

  if (!m) return <>{value}</>
  return (
    <>
      <span aria-hidden="true">
        {m[1]}
        {n}
        {m[3]}
      </span>
      <span className="sr-only">{value}</span>
    </>
  )
}
