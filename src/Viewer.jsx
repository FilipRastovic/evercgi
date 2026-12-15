import { useLayoutEffect, useRef, useState } from 'react'
import { Arrow } from './layout.jsx'

export const number = value => String(value).padStart(2, '0')

export function useSwipe(move) {
  const start = useRef(null)
  return {
    onTouchStart(event) {
      start.current = event.touches.length === 1 ? event.touches[0] : null
    },
    onTouchEnd(event) {
      if (!start.current) return
      const dx = event.changedTouches[0].clientX - start.current.clientX
      const dy = event.changedTouches[0].clientY - start.current.clientY
      start.current = null
      if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.5) {
        move(dx < 0 ? 1 : -1)
      }
    },
  }
}

export function Pagination({ index, count, move, label }) {
  return (
    <div className="pagination">
      <button aria-label={'Previous ' + label} onClick={() => move(-1)}><Arrow direction="left" /></button>
      <span aria-live="polite">{number(index + 1)} <i>/</i> {number(count)}</span>
      <button aria-label={'Next ' + label} onClick={() => move(1)}><Arrow /></button>
    </div>
  )
}

export default function Viewer({ title, media, initial = 0, close }) {
  const dialog = useRef(null)
  const [index, setIndex] = useState(initial)
  const item = media[index]
  const move = step => setIndex(i => (i + step + media.length) % media.length)
  const swipe = useSwipe(move)

  // Close before React detaches the dialog so the browser can restore focus to its opener.
  useLayoutEffect(() => {
    const element = dialog.current
    element.showModal()
    return () => element.close()
  }, [])

  function onKey(event) {
    if (event.target.tagName === 'VIDEO') return
    if (event.key === 'ArrowRight') move(1)
    if (event.key === 'ArrowLeft') move(-1)
  }

  return (
    <dialog ref={dialog} className="viewer" aria-label={title} onKeyDown={onKey}
      onCancel={event => { event.preventDefault(); close() }}>
      <div className="viewer-bar">
        <h2>{title}</h2>
        <button className="close" onClick={close} aria-label="Close project">
          Close
          <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M4 4l16 16M4 20 20 4" fill="none" stroke="currentColor" strokeWidth="1.5" />
          </svg>
        </button>
      </div>
      <div className="stage" {...swipe} onClick={e => { if (e.target === e.currentTarget) close() }}>
        {item.video ? (
          <video key={item.video} aria-label={item.alt} src={item.video} poster={item.thumb}
            muted autoPlay playsInline controls loop />
        ) : (
          <img key={item.src} alt={item.alt} src={item.src} />
        )}
      </div>
      <div className="viewer-bar">
        {media.length > 1 && (
          <>
            <div className="frames">
              {media.map((frame, i) =>
                <button key={frame.thumb} aria-label={(frame.video ? 'Play ' : 'Show ') + frame.alt}
                  aria-pressed={i === index} onClick={() => setIndex(i)}>
                  <img alt="" src={frame.thumb} />
                  {frame.video && <span className="play" />}
                </button>
              )}
            </div>
            <Pagination index={index} count={media.length} move={move} label="view" />
          </>
        )}
      </div>
    </dialog>
  )
}
