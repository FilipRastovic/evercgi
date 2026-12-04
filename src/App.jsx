import { useEffect, useRef, useState } from 'react'
import { GALLERY } from './gallery.js'
import { Header, Contact, Footer } from './layout.jsx'

// Muted loop that only downloads/plays while on screen, so 9 videos don't all load at once.
function LoopVideo({ item }) {
  const ref = useRef(null)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        if (!el.src) el.src = `/gallery/${item.src}.mp4`
        el.play().catch(() => {})
      } else {
        el.pause()
      }
    }, { rootMargin: '200px' })
    io.observe(el)
    return () => io.disconnect()
  }, [item.src])
  return (
    <video
      ref={ref}
      poster={`/gallery/${item.src}-poster.webp`}
      width={item.w}
      height={item.h}
      muted
      loop
      playsInline
      preload="none"
    />
  )
}

function Gallery() {
  const [lightbox, setLightbox] = useState(null)

  useEffect(() => {
    if (!lightbox) return
    const onKey = (e) => e.key === 'Escape' && setLightbox(null)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [lightbox])

  return (
    <>
      <section id="top" className="gallery">
        <div className="gallery-masonry">
          {GALLERY.map((item, i) => (
            <div key={item.src} className="gallery-item" onClick={() => setLightbox(item)}>
              {item.type === 'video' ? (
                <LoopVideo item={item} />
              ) : (
                <img
                  src={`/gallery/${item.src}-sm.webp`}
                  width={item.w}
                  height={item.h}
                  alt=""
                  loading={i < 6 ? 'eager' : 'lazy'}
                  fetchpriority={i < 3 ? 'high' : undefined}
                  decoding="async"
                />
              )}
            </div>
          ))}
        </div>
      </section>

      {lightbox && (
        <div className="lightbox" onClick={() => setLightbox(null)}>
          <button className="lightbox-close" aria-label="Close" onClick={() => setLightbox(null)}>✕</button>
          {lightbox.type === 'video' ? (
            <video
              src={`/gallery/${lightbox.src}.mp4`}
              autoPlay
              muted
              loop
              playsInline
              controls
              onClick={(e) => e.stopPropagation()}
            />
          ) : (
            <img src={`/gallery/${lightbox.src}.webp`} alt="" onClick={(e) => e.stopPropagation()} />
          )}
        </div>
      )}
    </>
  )
}

export default function App() {
  return (
    <>
      <Header />
      <Gallery />
      <Contact />
      <Footer />
    </>
  )
}

