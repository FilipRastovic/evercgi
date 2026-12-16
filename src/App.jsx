import { useEffect, useRef, useState } from 'react'
import { categories, projects, workFor } from './gallery.js'
import { Header, Arrow, About, Contact } from './layout.jsx'
import Viewer from './Viewer.jsx'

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
  const sizes = '(max-width: 700px) 100vw, 55vw'
  return (
    <img alt={item.alt} style={{ objectPosition: position }}
      src={item.width === 1000 ? item.thumb : item.src || item.thumb}
      srcSet={item.width > 1000 ? item.thumb + ' 1000w, ' + item.src + ' ' + item.width + 'w' : undefined}
      sizes={sizes} fetchpriority={priority ? 'high' : undefined} loading={priority ? 'eager' : 'lazy'} decoding="async" />
  )
}

function Cover({ project, open, filter, priority }) {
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
        <Artwork priority={priority} item={item} position={project.position} />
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
        {items.map((project, index) => (
          <Cover priority={index === 0} key={project.id} project={project} open={open} filter={filter} />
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
        <h1 className="sr-only">Lightvity — CGI portfolio by Marko Bokan</h1>
        <Work filter={filter} setFilter={setFilter} open={open} />
        <About />
      </main>
      <Contact />
      {selected && <Viewer key={selected.id} title={selected.title} media={selected.media} close={close} />}
    </div>
  )
}
