import { useEffect, useState } from 'react'

export function Arrow({ direction = 'right' }) {
  return (
    <svg aria-hidden="true" className={'arrow ' + direction} width="24" height="24" viewBox="0 0 24 24" fill="none">
      <path d="M2 12h19M13 4l8 8-8 8" stroke="currentColor" strokeWidth="1.45" />
    </svg>
  )
}

export function Brand({ home = false }) {
  return (
    <a className="brand" href={home ? '#top' : '/'} aria-label="Lightvity home">
      <svg viewBox="0 0 38 36" fill="currentColor" aria-hidden="true">
        <path d="M0 9 7 5v26L0 35zm11-6 6-3v21l-6 3zm0 25L34 15v7L11 35zm11 4 12-7v7l-6 3z" />
      </svg>
      Lightvity
    </a>
  )
}

export function Header({ home = false }) {
  const [overlay, setOverlay] = useState(home)

  useEffect(() => {
    if (!home) return
    const hero = document.querySelector('.hero')
    const observer = new IntersectionObserver(([entry]) => {
      setOverlay(entry.intersectionRatio >= 0.84)
    }, { threshold: 0.84 })
    observer.observe(hero)
    return () => observer.disconnect()
  }, [home])

  return (
    <header className={overlay ? 'header overlay' : 'header'}>
      <Brand home={home} />
      <nav aria-label="Main navigation">
        <a href={home ? '#work' : '/#work'}>Work</a>
        <a href={home ? '#about' : '/#about'}>About</a>
        <a href="#contact">Contact <Arrow direction="diagonal" /></a>
      </nav>
    </header>
  )
}

export function About() {
  return (
    <section id="about" className="about">
      <img src="/gallery/cam01-set02-124f.webp" alt="Two pendant lights above a black dining table" width="1500" height="1500" loading="lazy" />
      <div>
        <h2 className="eyebrow">About Lightvity</h2>
        <p>I’m Marko Bokan, a 3D artist based in Novi Sad, Serbia.</p>
        <p>I create stills and animations at different scales, from buildings and furniture to the molecular detail of medical illustration.</p>
      </div>
    </section>
  )
}

const email = 'markobokan88@gmail.com'
const socials = [
  ['Instagram', 'https://www.instagram.com/lightvity/'],
  ['Behance', 'https://www.behance.net/marko_bokan'],
  ['LinkedIn', 'https://www.linkedin.com/in/markobokan/'],
]

export function Contact() {
  return (
    <footer id="contact">
      <h2 className="eyebrow">Contact</h2>
      <a className="email" href={'mailto:' + email}>{email}<Arrow direction="diagonal" /></a>
      <div className="details">
        <p>Marko Bokan<br />Novi Sad, Serbia</p>
        <p>Monday – Friday<br />09:00 – 17:00 Central Europe</p>
        <div className="socials">
          {socials.map(([label, url]) =>
            <a key={label} href={url} target="_blank" rel="noopener noreferrer">{label} <Arrow direction="diagonal" /></a>
          )}
        </div>
      </div>
      <div className="colophon">
        <small>© {new Date().getFullYear()} Lightvity</small>
        <a href="#top">Back to top <Arrow direction="up" /></a>
      </div>
    </footer>
  )
}
