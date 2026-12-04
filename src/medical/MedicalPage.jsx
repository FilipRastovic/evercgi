import { useEffect, useRef, useState } from 'react'
import { Header, Contact, Footer } from '../layout.jsx'
import { MEDICAL_PROJECTS } from './projects.js'

// Muted autoplay loop in the original 16:9 frame. Native controls give pause and full screen.
function ProjectVideo({ video }) {
  const ref = useRef(null)
  useEffect(() => {
    const el = ref.current
    el.muted = true // React does not reliably write the attribute, and autoplay requires it
    el.play().catch(() => {})
  }, [video.src])
  return (
    <video
      ref={ref}
      className="medical-video"
      src={video.src}
      poster={video.poster}
      width="1920"
      height="1080"
      aria-label={video.label}
      autoPlay
      muted
      loop
      playsInline
      controls
      preload="auto"
    />
  )
}

function Stills({ stills }) {
  const [open, setOpen] = useState(null)

  useEffect(() => {
    if (!open) return
    const onKey = (e) => e.key === 'Escape' && setOpen(null)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <>
      <div className="medical-stills">
        {stills.map((still) => (
          <figure key={still.name}>
            <button type="button" onClick={() => setOpen(still)} aria-label={`Enlarge: ${still.alt}`}>
              <img
                src={`${still.name}-sm.webp`}
                srcSet={`${still.name}-sm.webp 960w, ${still.name}.webp 1920w`}
                sizes="(max-width: 768px) 100vw, 620px"
                width="960"
                height="540"
                alt={still.alt}
                loading="lazy"
                decoding="async"
              />
            </button>
            <figcaption>{still.caption}</figcaption>
          </figure>
        ))}
      </div>

      {open && (
        <div className="lightbox" onClick={() => setOpen(null)}>
          <button className="lightbox-close" aria-label="Close" onClick={() => setOpen(null)}>✕</button>
          <img src={`${open.name}.webp`} alt={open.alt} onClick={(e) => e.stopPropagation()} />
        </div>
      )}
    </>
  )
}

function Project({ project }) {
  return (
    <article id={project.id} className="medical-project">
      <h2>{project.title}</h2>
      <p className="medical-meta">{project.meta}</p>
      {project.software && (
        <div className="medical-software">
          <h3>Software</h3>
          <ul>
            {project.software.map((name) => <li key={name}>{name}</li>)}
          </ul>
        </div>
      )}
      <ProjectVideo video={project.video} />

      <h3>Stills</h3>
      <Stills stills={project.stills} />

      <div className="medical-about">
        <h3>The science</h3>
        <p>{project.description}</p>
        <ul className="medical-legend">
          {project.legend.map((item) => (
            <li key={item.label}><span style={{ background: item.color }} />{item.label}</li>
          ))}
        </ul>
      </div>
    </article>
  )
}

export default function MedicalPage() {
  return (
    <>
      <Header page="medical" />
      <main className="medical">
        <div className="medical-intro">
          <h1>Medical CGI</h1>
          <p>Scientific visualization in 3D: animation and stills.</p>
        </div>
        {MEDICAL_PROJECTS.map((project) => <Project key={project.id} project={project} />)}
      </main>
      <Contact />
      <Footer />
    </>
  )
}
