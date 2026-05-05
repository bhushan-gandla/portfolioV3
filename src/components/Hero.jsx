export const SHARDS = [
  { id: 's-calendar', rot: -6,  delay: '0.9s',  dir: 'from-left',   src: '/assets/calendar.svg' },
  { id: 's-code',     rot:  5,  delay: '1.0s',  dir: 'from-right',  src: '/assets/code.svg' },
  { id: 's-tooltip',  rot: -4,  delay: '1.25s', dir: 'from-top',    src: '/assets/tooltip.svg' },
  { id: 's-skeleton', rot:  0,  delay: '1.2s',  dir: 'from-top',    src: '/assets/message-card-skeleton.svg' },
  { id: 's-buttons',  rot:  4,  delay: '1.15s', dir: 'from-right',  src: '/assets/buttons.svg' },
  { id: 's-dialog',   rot: -3,  delay: '1.1s',  dir: 'from-left',   src: '/assets/dialog.svg' },
  { id: 's-switch',   rot:  0,  delay: '1.35s', dir: 'from-right',  src: '/assets/switch.svg' },
  { id: 's-message',  rot: -5,  delay: '1.25s', dir: 'from-bottom', src: '/assets/message-card.svg' },
  { id: 's-password', rot:  3,  delay: '1.45s', dir: 'from-bottom', src: '/assets/password.svg' },
  { id: 's-toast',    rot: -3,  delay: '1.35s', dir: 'from-bottom', src: '/assets/toast.svg' },
  { id: 's-steps',    rot:  4,  delay: '1.2s',  dir: 'from-bottom', src: '/assets/steps.svg' },
]

function RotateIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 12a9 9 0 1 0 3-6.7"/><path d="M3 4v5h5"/>
    </svg>
  )
}

function Shard({ id, rot, delay, dir, src }) {
  return (
    <div className={`shard intro ${dir}`} id={id} data-rot={rot} style={{ animationDelay: delay }}>
      <div className="shard-entry">
        <div className="shard-inner">
          <img src={src} alt="" draggable={false} />
        </div>
        <button className="rot-handle" aria-label="Rotate">
          <RotateIcon />
        </button>
      </div>
    </div>
  )
}

export default function Hero() {
  return (
    <section className="hero" id="hero">
      <div className="hero-pin" id="heroPin">

        {SHARDS.map(s => <Shard key={s.id} {...s} />)}

        <div className="hero-center">
          <span className="eyebrow">Available for work · Q3 2026</span>
          <h1>Bhushan Gandla</h1>
          <p className="tagline">
            Building delightful experiences,<br />one pixel at a time.
          </p>
          <div className="actions">
            <a href="#work" className="btn btn-primary">
              See my work
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 12h14M13 5l7 7-7 7" />
              </svg>
            </a>
            <a href="#contact" className="btn btn-ghost">Get in touch</a>
          </div>

          <div className="stickers" aria-label="Core skills">
            <div className="sticker" style={{ '--r': '-8deg', '--d': '2.5s' }}>
              <div className="sticker-inner"><img src="/assets/figma.svg" alt="Figma" draggable={false} /></div>
            </div>
            <div className="sticker" style={{ '--r': '5deg', '--d': '2.65s' }}>
              <div className="sticker-inner"><img src="/assets/react.svg" alt="React" draggable={false} /></div>
            </div>
            <div className="sticker" style={{ '--r': '-4deg', '--d': '2.8s' }}>
              <div className="sticker-inner"><img src="/assets/angular.svg" alt="Angular" draggable={false} /></div>
            </div>
            <div className="sticker" style={{ '--r': '7deg', '--d': '2.95s' }}>
              <div className="sticker-inner"><img src="/assets/html.svg" alt="HTML" draggable={false} /></div>
            </div>
          </div>
        </div>

        <div className="drag-hint" id="dragHint">
          <span>✦</span><span>Drag the pieces · hover to rotate</span>
        </div>
      </div>
    </section>
  )
}
