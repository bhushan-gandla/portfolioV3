import { useEffect } from 'react'
import Hero, { SHARDS } from '../components/Hero'
import About from '../components/About'
import Work, { PROJECTS } from '../components/Work'
import Contact from '../components/Contact'

export default function Landing() {
  useEffect(() => {
    const shards = [...document.querySelectorAll('.shard')]
    const heroEl = document.getElementById('hero')
    const heroCenterEl = document.querySelector('.hero-center')
    const topbarEl = document.getElementById('topbar')
    const progressBarEl = document.getElementById('progressBar')
    const dragHintEl = document.getElementById('dragHint')

    if (!heroEl || !heroCenterEl || !topbarEl || !progressBarEl) return

    /* ---- Shard state ---- */
    const stateMap = new Map()
    shards.forEach(s => {
      stateMap.set(s, { dx: 0, dy: 0, rot: parseFloat(s.dataset.rot || '0'), driftX: 0, driftY: 0 })
    })

    function applyTransform(el) {
      const st = stateMap.get(el)
      const inner = el.querySelector('.shard-inner')
      el.style.transform = `translate(${st.dx + st.driftX}px, ${st.dy + st.driftY}px)`
      inner.style.transform = `rotate(${st.rot}deg)`
    }
    shards.forEach(applyTransform)

    /* ---- Drag to move ---- */
    let activeShard = null, startX = 0, startY = 0, startDX = 0, startDY = 0
    let hintHidden = false

    function hideHint() {
      if (!hintHidden && dragHintEl) {
        dragHintEl.classList.add('hidden')
        hintHidden = true
      }
    }

    const pDownMap = new Map(), pMoveMap = new Map(), pUpMap = new Map(), pCancelMap = new Map()

    shards.forEach(s => {
      const onDown = (e) => {
        if (e.target.closest('.rot-handle')) return
        e.preventDefault()
        s.setPointerCapture(e.pointerId)
        activeShard = s
        s.classList.add('dragging')
        startX = e.clientX; startY = e.clientY
        const st = stateMap.get(s)
        startDX = st.dx; startDY = st.dy
        hideHint()
      }
      const onMove = (e) => {
        if (activeShard !== s) return
        const st = stateMap.get(s)
        st.dx = startDX + (e.clientX - startX)
        st.dy = startDY + (e.clientY - startY)
        applyTransform(s)
      }
      const onUp = (e) => {
        if (activeShard === s) {
          s.classList.remove('dragging')
          try { s.releasePointerCapture(e.pointerId) } catch {}
          activeShard = null
        }
      }
      const onCancel = () => { s.classList.remove('dragging'); activeShard = null }

      s.addEventListener('pointerdown', onDown)
      s.addEventListener('pointermove', onMove)
      s.addEventListener('pointerup', onUp)
      s.addEventListener('pointercancel', onCancel)
      pDownMap.set(s, onDown); pMoveMap.set(s, onMove); pUpMap.set(s, onUp); pCancelMap.set(s, onCancel)
    })

    /* ---- Rotate handles ---- */
    const cleanups = []
    shards.forEach(s => {
      const handle = s.querySelector('.rot-handle')
      if (!handle) return
      let rotating = false, centerX = 0, centerY = 0, startAngle = 0, startRot = 0

      const onDown = (e) => {
        e.preventDefault(); e.stopPropagation()
        handle.setPointerCapture(e.pointerId)
        const r = s.getBoundingClientRect()
        centerX = r.left + r.width / 2; centerY = r.top + r.height / 2
        startAngle = Math.atan2(e.clientY - centerY, e.clientX - centerX) * 180 / Math.PI
        startRot = stateMap.get(s).rot
        rotating = true; s.classList.add('dragging'); hideHint()
      }
      const onMove = (e) => {
        if (!rotating) return
        const angle = Math.atan2(e.clientY - centerY, e.clientX - centerX) * 180 / Math.PI
        stateMap.get(s).rot = startRot + (angle - startAngle)
        applyTransform(s)
      }
      const onUp = (e) => {
        if (!rotating) return
        rotating = false; s.classList.remove('dragging')
        try { handle.releasePointerCapture(e.pointerId) } catch {}
      }
      const onDbl = (e) => {
        e.stopPropagation()
        stateMap.get(s).rot = parseFloat(s.dataset.rot || '0')
        applyTransform(s)
      }

      handle.addEventListener('pointerdown', onDown)
      handle.addEventListener('pointermove', onMove)
      handle.addEventListener('pointerup', onUp)
      handle.addEventListener('pointercancel', onUp)
      handle.addEventListener('dblclick', onDbl)
      cleanups.push(() => {
        handle.removeEventListener('pointerdown', onDown)
        handle.removeEventListener('pointermove', onMove)
        handle.removeEventListener('pointerup', onUp)
        handle.removeEventListener('pointercancel', onUp)
        handle.removeEventListener('dblclick', onDbl)
      })
    })

    /* ---- Scroll drift vectors ---- */
    const driftVec = new WeakMap()
    function measureVectors() {
      shards.forEach(s => {
        const r = s.getBoundingClientRect()
        const cx = window.innerWidth / 2, cy = window.innerHeight / 2
        let dx = (r.left + r.width / 2) - cx
        let dy = (r.top + r.height / 2) - cy
        const mag = Math.max(1, Math.hypot(dx, dy))
        driftVec.set(s, { dx: dx / mag, dy: dy / mag })
      })
    }
    const measureTimer = setTimeout(measureVectors, 1500)
    const onResize = () => setTimeout(measureVectors, 60)
    window.addEventListener('resize', onResize)

    /* ---- Main scroll handler ---- */
    let ticking = false
    function onScroll() {
      if (ticking) return
      ticking = true
      requestAnimationFrame(() => {
        const y = window.scrollY
        const vh = window.innerHeight
        const heroRunway = Math.max(1, heroEl.offsetHeight - vh)
        const heroProg = Math.min(1, Math.max(0, (y - heroEl.offsetTop) / heroRunway))
        const shardProg = Math.min(1, heroProg / 0.55)
        const copyProg = Math.max(0, (heroProg - 0.75) / 0.25)

        const docH = document.documentElement.scrollHeight - vh
        progressBarEl.style.width = (y / docH * 100) + '%'
        topbarEl.classList.toggle('scrolled', y > 12)

        const sections = ['hero', 'about', 'work', 'contact']
        let current = 'hero'
        for (const id of sections) {
          const el = document.getElementById(id)
          if (el && el.getBoundingClientRect().top <= vh * 0.35) current = id
        }
        document.querySelectorAll('.topbar nav a').forEach(a => {
          a.classList.toggle('active', a.getAttribute('href') === '#' + current)
        })

        shards.forEach(s => {
          const v = driftVec.get(s) || { dx: 0, dy: 0 }
          const st = stateMap.get(s)
          const dist = shardProg * 420
          st.driftX = v.dx * dist; st.driftY = v.dy * dist
          applyTransform(s)
          s.style.opacity = String(Math.max(0, 1 - shardProg * 1.15))
        })

        heroCenterEl.style.transform = `translateY(${-copyProg * 48}px)`
        heroCenterEl.style.opacity = String(1 - copyProg * 0.95)

        if (document.body.dataset.stickersIn === '1') {
          document.querySelectorAll('.sticker').forEach((el, i) => {
            const p = Math.min(1, Math.max(0, shardProg * (1 - i * 0.08) * 1.1))
            const baseRot = parseFloat(getComputedStyle(el).getPropertyValue('--r')) || 0
            const yOff = p * 180
            const rot = baseRot + p * (i % 2 === 0 ? -18 : 18)
            el.style.transform = `translateY(${yOff}px) rotate(${rot}deg) scale(${1 - p * 0.15})`
            el.style.opacity = String(1 - p)
          })
        }

        ticking = false
      })
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()

    /* ---- Sticker stamp → stamped class ---- */
    const stickerEls = [...document.querySelectorAll('.sticker')]
    stickerEls.forEach(el => {
      el.addEventListener('animationend', () => el.classList.add('stamped'), { once: true })
    })
    const lastDelay = stickerEls.length
      ? Math.max(...stickerEls.map(el => parseFloat(getComputedStyle(el).getPropertyValue('--d')) || 2.4))
      : 2.4
    const stickerTimer = setTimeout(() => {
      stickerEls.forEach(el => el.classList.add('stamped'))
      document.body.dataset.stickersIn = '1'
      onScroll()
    }, (lastDelay + 0.7) * 1000)

    /* ---- Project stage scroll ---- */
    const stageScrollEl = document.getElementById('stageScroll')
    let stageScrollHandler = null, stageResizeHandler = null

    if (stageScrollEl) {
      const N = PROJECTS.length
      stageScrollEl.style.height = `calc((${N} + 0.5) * 100vh)`

      const track = document.getElementById('stageTrack')
      const dots = [...document.querySelectorAll('.stage-dots .dot')]
      const idxEl = document.getElementById('stageIdx')
      const labelEl = document.getElementById('stageLabel')

      if (track) {
        const cards = [...track.querySelectorAll('.project-card')]

        const lerp = (a, b, t) => a + (b - a) * t
        const clamp = (v, a, b) => Math.max(a, Math.min(b, v))
        const easeOut3 = x => 1 - Math.pow(1 - x, 3)

        function layout() {
          const scrollRect = stageScrollEl.getBoundingClientRect()
          const totalRunway = stageScrollEl.offsetHeight - window.innerHeight
          const scrolled = clamp(-scrollRect.top, 0, totalRunway)
          const t = totalRunway > 0 ? scrolled / totalRunway : 0
          const progress = t * (N - 1)
          const gap = Math.min((track.clientWidth || window.innerWidth) * 0.46, 720)
          const activeIdx = Math.round(progress)

          cards.forEach((card, i) => {
            const p = i - progress
            const ap = Math.abs(p)
            const sc = ap < 1 ? lerp(1, 0.78, easeOut3(ap)) : lerp(0.78, 0.6, clamp(ap - 1, 0, 1))
            const op = ap < 1.2 ? 1 : lerp(1, 0, clamp(ap - 1.2, 0, 0.8))
            const blur = ap < 0.3 ? 0 : lerp(0, 6, clamp(ap, 0, 1.5))
            const yOff = ap < 1 ? 0 : lerp(0, 20, clamp(ap - 1, 0, 1))
            const ry = clamp(p, -1.2, 1.2) * -6

            card.style.transform = `translate(-50%, -50%) translate(${p * gap}px, ${yOff}px) scale(${sc}) rotateY(${ry}deg)`
            card.style.opacity = String(op)
            card.style.filter = `blur(${blur}px)`
            card.style.zIndex = String(Math.round(100 - ap * 10))
          })

          dots.forEach((d, i) => d.classList.toggle('active', i === activeIdx))
          if (idxEl) idxEl.textContent = String(activeIdx + 1).padStart(2, '0')
          if (labelEl && PROJECTS[activeIdx]) {
            labelEl.textContent = PROJECTS[activeIdx].name + ' · ' + PROJECTS[activeIdx].chip
          }
        }

        let rafPending = false
        stageScrollHandler = () => {
          if (rafPending) return
          rafPending = true
          requestAnimationFrame(() => { layout(); rafPending = false })
        }
        stageResizeHandler = stageScrollHandler

        window.addEventListener('scroll', stageScrollHandler, { passive: true })
        window.addEventListener('resize', stageResizeHandler)
        layout()
      }
    }

    return () => {
      clearTimeout(measureTimer)
      clearTimeout(stickerTimer)
      window.removeEventListener('resize', onResize)
      window.removeEventListener('scroll', onScroll)
      if (stageScrollHandler) window.removeEventListener('scroll', stageScrollHandler)
      if (stageResizeHandler) window.removeEventListener('resize', stageResizeHandler)
      shards.forEach(s => {
        s.removeEventListener('pointerdown', pDownMap.get(s))
        s.removeEventListener('pointermove', pMoveMap.get(s))
        s.removeEventListener('pointerup', pUpMap.get(s))
        s.removeEventListener('pointercancel', pCancelMap.get(s))
      })
      cleanups.forEach(fn => fn())
      delete document.body.dataset.stickersIn
    }
  }, [])

  return (
    <>
      <div className="progress"><div className="progress-bar" id="progressBar" /></div>

      <header className="topbar" id="topbar">
        <div className="brand">Bhushan Gandla</div>
        <nav>
          <a href="#about">About</a>
          <a href="#work">Work</a>
          <a href="#contact">Contact</a>
        </nav>
        <a href="#contact" className="cta">Let&apos;s talk</a>
      </header>

      <Hero />
      <About />
      <Work />
      <Contact />
    </>
  )
}
