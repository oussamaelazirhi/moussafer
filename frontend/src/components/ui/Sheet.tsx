import { useRef, useState } from 'react'
import type { ReactNode, PointerEvent } from 'react'

type Props = { children: ReactNode; className?: string; initialHeight?: number }

export default function Sheet({ children, className = '', initialHeight = 54 }: Props) {
  const [height, setHeight] = useState(initialHeight)
  const startY = useRef<number | null>(null)
  const startHeight = useRef(height)

  function onPointerDown(event: PointerEvent<HTMLDivElement>) {
    startY.current = event.clientY
    startHeight.current = height
    event.currentTarget.setPointerCapture(event.pointerId)
  }
  function onPointerMove(event: PointerEvent<HTMLDivElement>) {
    if (startY.current === null) return
    const delta = startY.current - event.clientY
    const next = Math.max(34, Math.min(84, startHeight.current + delta / window.innerHeight * 100))
    setHeight(next)
  }
  function onPointerUp() { startY.current = null }

  return (
    <section className={`sheet ${className}`} style={{ height: `${height}vh` }}>
      <div className="sheet-handle-area" onPointerDown={onPointerDown} onPointerMove={onPointerMove} onPointerUp={onPointerUp} onPointerCancel={onPointerUp} role="separator" aria-label="Ajuster le panneau">
        <span className="sheet-handle" />
      </div>
      <div className="sheet-content">{children}</div>
    </section>
  )
}