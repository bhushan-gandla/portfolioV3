export const PROJECTS = [
  { num: '01', name: 'Nimbus AI',  tag: 'AI workspace · 2025',         chip: 'Product',      a: '#c7d2fe', b: '#6366f1' },
  { num: '02', name: 'Harbor',     tag: 'Design system · 2024',         chip: 'Systems',      a: '#fde68a', b: '#f59e0b' },
  { num: '03', name: 'Loop',       tag: 'Realtime collab · 2024',       chip: 'Web app',      a: '#a7f3d0', b: '#10b981' },
  { num: '04', name: 'Canvas',     tag: 'Creative tooling · 2023',      chip: 'Experiment',   a: '#fecaca', b: '#ef4444' },
  { num: '05', name: 'Signal',     tag: 'Analytics dashboard · 2023',   chip: 'Enterprise',   a: '#bae6fd', b: '#0ea5e9' },
  { num: '06', name: 'Orbit',      tag: 'Mobile app · 2022',            chip: 'iOS · Android',a: '#e9d5ff', b: '#a855f7' },
]

export default function Work() {
  return (
    <section
      className="next-section"
      id="work"
      style={{ padding: 0, display: 'block', minHeight: 0, background: '#f5f5f7', borderTop: '1px solid rgba(0,0,0,.08)', overflow: 'visible' }}
    >
      <div className="stage-scroll" id="stageScroll">
        <div className="stage-pin">
          <div className="stage-header">
            <span className="eyebrow" style={{ marginBottom: '14px' }}>03 — Selected work</span>
            <h2 className="stage-title">Projects in focus.</h2>
            <p className="stage-sub">Scroll to shuffle. Each one takes the stage.</p>
          </div>

          <div className="stage-track" id="stageTrack">
            {PROJECTS.map(p => (
              <article
                key={p.num}
                className="project-card"
                style={{ '--pc-a': p.a, '--pc-b': p.b }}
              >
                <div className="pc-media">
                  <span className="pc-chip">{p.chip}</span>
                  <span className="pc-num">{p.num}</span>
                  <span className="pc-placeholder">Project image</span>
                </div>
                <div className="pc-body">
                  <h3>{p.name}</h3>
                  <p className="kicker">{p.tag}</p>
                </div>
              </article>
            ))}
          </div>

          <div className="stage-meta">
            <div className="stage-counter">
              <span id="stageIdx">01</span>
              <span className="sep">/</span>
              <span id="stageTotal">{String(PROJECTS.length).padStart(2, '0')}</span>
            </div>
            <div className="stage-dots">
              {PROJECTS.map((_, i) => <span key={i} className="dot" />)}
            </div>
            <div className="stage-label" id="stageLabel">—</div>
          </div>
        </div>
      </div>
    </section>
  )
}
