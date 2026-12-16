import { useEffect, useState } from 'react'
import { motion, AnimatePresence, useScroll } from 'motion/react'
import { PRINT } from './ui'
import { slides } from './slides'
const go = i => document.getElementById('s' + i)?.scrollIntoView({ behavior: 'smooth' })
export default function App() {
  const [cur, setCur] = useState(0), [menu, setMenu] = useState(false), { scrollYProgress } = useScroll()
  useEffect(() => {
    if (PRINT) { document.documentElement.classList.add('print'); return }
    const o = new IntersectionObserver(es => es.forEach(e => e.isIntersecting && setCur(+e.target.id.slice(1))), { rootMargin: '-50% 0px -50% 0px' })
    slides.forEach((_, i) => o.observe(document.getElementById('s' + i))); return () => o.disconnect()
  }, [])
  useEffect(() => {
    const k = e => {
      const d = ['ArrowDown', 'ArrowRight', 'PageDown', ' '].includes(e.key) ? 1 : ['ArrowUp', 'ArrowLeft', 'PageUp'].includes(e.key) ? -1 : 0
      if (e.key === 'Escape') setMenu(false)
      if (e.key === 'f') document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen?.()
      if (d && !(e.key === ' ' && e.target.closest('button'))) { e.preventDefault(); go(Math.max(0, Math.min(slides.length - 1, cur + d))) }
    }
    addEventListener('keydown', k); return () => removeEventListener('keydown', k)
  }, [cur])
  const btn = 'rounded-full bg-ink/80 text-white backdrop-blur px-4 py-2 text-sm cursor-pointer hover:bg-brand'
  return <>
    {slides.map(([t, S], i) => <div id={'s' + i} key={t}><S go={go} /></div>)}
    {!PRINT && <>
      <motion.div className="fixed top-0 inset-x-0 h-1 bg-brand origin-left z-50" style={{ scaleX: scrollYProgress }} />
      <nav className="fixed bottom-4 right-4 z-50 flex gap-2">
        <button className={btn} onClick={() => go(cur - 1)} aria-label="Precedente">↑</button>
        <button className={btn} onClick={() => setMenu(!menu)}>Indice {cur + 1}/{slides.length}</button>
        <button className={btn} onClick={() => go(cur + 1)} aria-label="Successiva">↓</button></nav>
      <AnimatePresence>{menu && <motion.ol initial={{ opacity: 0, y: 20, scale: .95 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 20 }} className="fixed bottom-16 right-4 z-50 w-72 max-h-[80svh] overflow-auto rounded-2xl bg-ink/95 text-white p-2 shadow-2xl">
        {slides.map(([t], i) => <li key={t}><button onClick={() => { go(i); setMenu(false) }} className={`w-full text-left px-3 py-2 rounded-lg text-sm cursor-pointer hover:bg-white/10 ${i === cur ? 'bg-brand' : ''}`}>{i + 1}. {t}</button></li>)}
      </motion.ol>}</AnimatePresence></>}
  </>
}
