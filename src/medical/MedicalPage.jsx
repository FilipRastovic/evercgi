import { useRef, useState } from 'react'
import { Header, Contact, Arrow } from '../layout.jsx'
import Viewer, { number } from '../Viewer.jsx'
import { MEDICAL_PROJECTS } from './projects.js'

function MedicalIndex() {
  return (
    <section className="medical-index" aria-labelledby="medical-title">
      <h1 id="medical-title">Medical CGI</h1>
      <div className="films">
        {MEDICAL_PROJECTS.map(project => (
          <a className="cover" key={project.id} href={project.href}>
            <div className="art">
              <img src={project.video.poster} alt={project.video.label} width="1920" height="1080" />
              <span className="play" />
            </div>
            <div className="caption">
              <h2>{project.title}</h2>
              <Arrow direction="diagonal" />
            </div>
          </a>
        ))}
      </div>
    </section>
  )
}

function Project({ project }) {
  const video = useRef(null)
  const [started, setStarted] = useState(false)
  const [open, setOpen] = useState(null)
  const media = project.stills.map(still => ({
    src: still.name + '.webp', thumb: still.name + '-sm.webp', alt: still.alt,
  }))

  function play() {
    setStarted(true)
    video.current.play().catch(() => setStarted(false))
    video.current.focus()
  }

  return (
    <article id={project.id}>
      <p className="eyebrow">Medical &amp; Scientific CGI</p>
      <h1>{project.title}</h1>
      <p className="film-meta">{project.meta}</p>
      <div className="film">
        <video ref={video} aria-label={project.video.label} src={project.video.src}
          poster={project.video.poster} width="1920" height="1080"
          playsInline loop muted controls={started} preload="none" />
        {!started && (
          <button onClick={play} aria-label="Play film"><span className="play" /></button>
        )}
      </div>
      {project.description && <div className="film-info">
        <div>
          <h2 className="eyebrow">The science</h2>
          <p>{project.description}</p>
          <ul className="legend">
            {project.legend.map(item => (
              <li key={item.label}><i style={{ background: item.color }} />{item.label}</li>
            ))}
          </ul>
        </div>
        {project.software?.length > 0 && (
          <div>
            <h2 className="eyebrow">Software</h2>
            <ul>
              {project.software.map(name => <li key={name}>{name}</li>)}
            </ul>
          </div>
        )}
      </div>}
      {media.length > 0 && <h2 className="stills-title">Film Stills</h2>}
      {media.length > 0 && <div className="stills">
        {project.stills.map((still, i) => (
          <figure key={still.name}>
            <button className="art" onClick={() => setOpen(i)} aria-label={'Enlarge ' + still.alt}>
              <img loading="lazy" alt={still.alt} src={media[i].thumb}
                srcSet={media[i].thumb + ' 960w, ' + media[i].src + ' 1920w'}
                sizes="(max-width: 700px) 100vw, 45vw" width="960" height="540" />
            </button>
            <figcaption><span>{number(i + 1)}</span> {still.caption}</figcaption>
          </figure>
        ))}
      </div>}
      <a className="return" href="/medical/"><Arrow direction="left" /> All medical films</a>
      {open !== null &&
        <Viewer title={project.title} media={media} initial={open} close={() => setOpen(null)} />}
    </article>
  )
}

export default function MedicalPage() {
  const film = new URLSearchParams(window.location.search).get('film')
  const project = MEDICAL_PROJECTS.find(item => item.id === film)
  return (
    <div id="top">
      <Header />
      <main className="medical">
        {project ? <Project project={project} /> : <MedicalIndex />}
      </main>
      <Contact />
    </div>
  )
}
