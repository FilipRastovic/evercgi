import { useEffect, useRef, useState } from 'react'
import { categories, features, projects, workFor } from './gallery.js'
import { Header, Arrow, About, Contact } from './layout.jsx'
import Viewer, { useSwipe } from './Viewer.jsx'

function ProjectLink({ project, open, children, motion = false, ...props }) {
  if (project.href) return <a href={project.href} {...props}>{children}</a>
  return (
    <a href={'#project/' + project.id + (motion ? '/motion' : '')} {...props} onClick={event => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return
      event.preventDefault()
      open(event.currentTarget.hash)
    }}>{children}</a>
  )
}

function Artwork({ item, priority, position }) {
  const sizes = priority
    ? '(max-aspect-ratio: 3/2) 150svh, 100vw'
    : '(max-width: 700px) 100vw, 55vw'
  return (
    <img alt={item.alt} style={{ objectPosition: position }}
      src={item.width === 1000 && !priority ? item.thumb : item.src || item.thumb}
      srcSet={item.width > 1000 ? item.thumb + ' 1000w, ' + item.src + ' ' + item.width + 'w' : undefined}
      sizes={sizes} fetchpriority={priority ? 'high' : undefined} loading={priority ? 'eager' : 'lazy'} decoding="async" />
  )
}

function Feature({ open, viewing }) {
  const [index, setIndex] = useState(0)
  const project = features[index]
  const item = project.media[0]
  const motion = project.category === 'motion'
  const player = useRef(null)
  const [playing, setPlaying] = useState(false)
  const move = step => setIndex(i => (i + step + features.length) % features.length)
  const swipe = useSwipe(move)

  useEffect(() => {
    const video = player.current
    if (!video || viewing || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) video.play().catch(() => {})
      else video.pause()
    })
    observer.observe(video)
    return () => {
      observer.disconnect()
      video.pause()
    }
  }, [item, viewing])

  useEffect(() => {
    function onKey(event) {
      if (document.querySelector('dialog[open]') || window.scrollY > window.innerHeight / 2) return
      if (event.key === 'ArrowLeft') move(-1)
      if (event.key === 'ArrowRight') move(1)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  return (
    <section className="hero" aria-label="Featured projects" aria-roledescription="carousel" {...swipe}>
      <h1 className="sr-only">Lightvity — CGI portfolio by Marko Bokan</h1>
      <div className="hero-art" key={project.id}>
        {motion ? (
          <video ref={player} src={item.video} poster={item.thumb} aria-label={item.alt}
            muted playsInline loop preload="none" onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)} />
        ) : project.id === 'androgyne' ? (
          <picture>
            <source media="(max-aspect-ratio: 4/5)"
              srcSet={project.media[1].thumb + ' 1000w, ' + project.media[1].src + ' 1500w'}
              sizes="100svh" />
            <Artwork item={item} priority />
          </picture>
        ) : <Artwork item={item} position={project.position} priority />}
      </div>
      <div className="hero-copy" aria-live="polite" aria-atomic="true">
        <div key={project.id}>
          <p className="eyebrow">{categories[project.category]}</p>
          <h2>{project.title}</h2>
        </div>
        <div className="hero-actions">
          <ProjectLink className="project-link" project={project} open={open} aria-label={'View project — ' + project.title}>
            View project <Arrow direction="diagonal" />
          </ProjectLink>
          {motion && (
            <button aria-label={playing ? 'Pause preview' : 'Play preview'}
              onClick={() => playing ? player.current.pause() : player.current.play().catch(() => {})}>
              <svg aria-hidden="true" viewBox="0 0 20 20" width="18" height="18" fill="currentColor">
                <path d={playing ? 'M4 2h4v16H4zM12 2h4v16h-4z' : 'M4 2v16l14-8z'} />
              </svg>
            </button>
          )}
        </div>
      </div>
      <div className="reel">
        <button aria-label="Previous featured project" onClick={() => move(-1)}><Arrow direction="left" /></button>
        <div className="frames">
          {features.map((entry, i) => (
            <button key={entry.id} aria-label={'Feature ' + entry.title} aria-pressed={index === i}
              onClick={() => setIndex(i)}>
              <img src={entry.media[0].thumb} style={{ objectPosition: entry.position }} alt="" />
            </button>
          ))}
        </div>
        <button aria-label="Next featured project" onClick={() => move(1)}><Arrow /></button>
      </div>
    </section>
  )
}

function Cover({ project, open, filter }) {
  const item = project.media[0]
  const canPreview = item.video && !project.href
  const video = useRef(null)

  function preview() {
    if (!canPreview || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    video.current.play().catch(() => {})
  }

  return (
    <ProjectLink project={project} open={open} className="cover" motion={filter === 'motion'}
      onMouseEnter={preview} onMouseLeave={() => video.current?.pause()}>
      <div className="art">
        <Artwork item={item} position={project.position} />
        {canPreview && <video ref={video} preload="none" src={item.video} muted playsInline loop aria-hidden="true" />}
        {item.video && <span className="play" />}
      </div>
      <div className="caption">
        <div>
          <h3>{project.title}</h3>
          <span>{categories[filter === 'motion' ? filter : project.category]}</span>
        </div>
        <Arrow direction="diagonal" />
      </div>
    </ProjectLink>
  )
}

function Work({ filter, setFilter, open }) {
  const items = workFor(filter)
  return (
    <section id="work" className="work" aria-labelledby="work-title">
      <h2 id="work-title">Selected Work</h2>
      <div className="filters" role="group" aria-label="Filter work">
        {Object.entries({ all: 'All', ...categories }).map(([id, label]) => (
          <button key={id} aria-pressed={filter === id} onClick={() => setFilter(id)}>
            {label}
          </button>
        ))}
      </div>
      <div className="collection" key={filter}>
        {items.map(project => (
          <Cover key={project.id} project={project} open={open} filter={filter} />
        ))}
      </div>
      <a href="#work" className="return">Back to work <Arrow direction="up" /></a>
    </section>
  )
}

function currentProject() {
  const [, id, mode] = location.hash.match(/^#project\/([\w-]+)(\/motion)?$/) || []
  const entries = mode ? workFor('motion') : projects
  return entries.find(project => project.id === id && !project.href)
}

export default function App() {
  const [filter, setFilter] = useState('all')
  const [selected, setSelected] = useState(currentProject)

  useEffect(() => {
    function restore() {
      setSelected(currentProject())
    }
    window.addEventListener('popstate', restore)
    // The document initially contains only Vite's root. Resolve incoming section links after mount.
    const anchor = document.getElementById(location.hash.slice(1))
    anchor?.scrollIntoView({ behavior: 'instant' })
    return () => window.removeEventListener('popstate', restore)
  }, [])

  function open(hash) {
    history.pushState({ viewer: true }, '', hash)
    setSelected(currentProject())
  }

  function close() {
    if (history.state?.viewer) history.back()
    else {
      history.replaceState(null, '', location.pathname)
      setSelected(null)
    }
  }

  return (
    <div id="top">
      <Header home />
      <main>
        <Feature open={open} viewing={Boolean(selected)} />
        <Work filter={filter} setFilter={setFilter} open={open} />
        <About />
      </main>
      <Contact />
      {selected && <Viewer key={selected.id} title={selected.title} media={selected.media} close={close} />}
    </div>
  )
}
