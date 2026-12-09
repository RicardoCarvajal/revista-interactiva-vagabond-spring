import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
  type PointerEvent as ReactPointerEvent,
  type ReactNode,
} from 'react'

interface MagazineProps {
  /** Páginas en orden de lectura; número par (anverso y reverso de cada hoja). */
  pages: ReactNode[]
  /** Secciones del índice y la página en la que empieza cada una (la portada es la 1). */
  indice: { titulo: string; pagina: number }[]
}

/*
 * Geometría del doblez
 * --------------------
 * Todo se mide en anchos de página: la revista abierta va de x = 0 a x = 2, con el lomo
 * en x = 1, y de y = 0 a y = h. Pasar una hoja es llevar su esquina exterior desde
 * (2, y) hasta (0, y). El papel se dobla por la mediatriz entre la esquina en reposo y
 * su posición actual: a un lado queda lo que sigue plano y al otro lo que se levantó,
 * que se dibuja con el reverso de la hoja girado sobre ese pliegue.
 */

interface Point {
  x: number
  y: number
}

/** Hoja que se está doblando y dónde está su esquina. */
interface Fold extends Point {
  index: number
  /** true si se tomó de la esquina superior; false, de la inferior. */
  top: boolean
}

interface Anim {
  index: number
  top: boolean
  cur: Point
  /** 'follow' persigue un objetivo (puntero); 'timed' recorre un trayecto con duración fija. */
  kind: 'follow' | 'timed'
  target: Point
  from: Point
  start: number
  duration: number
  ease: (t: number) => number
  /** Hojas pasadas que quedan al terminar la animación (null = sin cambio). */
  commit: number | null
  /** En 'follow': terminar al llegar al objetivo (soltar el asomo de la esquina). */
  endOnArrive: boolean
  last: number
}

interface Gesture {
  index: number
  pointerId: number
  wasFlipped: boolean
  startX: number
  startY: number
  moved: boolean
  /** Datos para convertir el puntero a coordenadas de la revista. */
  left: number
  topPx: number
  pageW: number
  shift0: number
  shiftDelta: number
  lastX: number
  lastTime: number
  /** Velocidad horizontal en px/ms (negativa = hacia la izquierda). */
  vx: number
}

const DRAG_THRESHOLD = 5
const FLICK_SPEED = 0.45
/** Franja de la orilla exterior (en anchos de página) donde la esquina se asoma al pasar el puntero. */
const EDGE_ZONE = 0.16
const PEEK = 0.12

const clamp = (v: number, min: number, max: number) => Math.max(min, Math.min(max, v))
const easeInOut = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2)
const easeOut = (t: number) => 1 - Math.pow(1 - t, 3)

/** Recorta un polígono convexo con el semiplano (p − m)·n ≤ 0 (o ≥ 0 si keepPositive). */
function clipPolygon(points: Point[], m: Point, n: Point, keepPositive: boolean): Point[] {
  const side = (p: Point) => ((p.x - m.x) * n.x + (p.y - m.y) * n.y) * (keepPositive ? -1 : 1)
  const out: Point[] = []
  for (let i = 0; i < points.length; i++) {
    const a = points[i]
    const b = points[(i + 1) % points.length]
    const da = side(a)
    const db = side(b)
    if (da <= 0) out.push(a)
    if ((da < 0 && db > 0) || (da > 0 && db < 0)) {
      const t = da / (da - db)
      out.push({ x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t })
    }
  }
  return out
}

const polygonArea = (pts: Point[]) => {
  let area = 0
  for (let i = 0; i < pts.length; i++) {
    const a = pts[i]
    const b = pts[(i + 1) % pts.length]
    area += a.x * b.y - b.x * a.y
  }
  return Math.abs(area) / 2
}

const toClipPath = (pts: Point[], offsetX: number, h: number) =>
  `polygon(${pts
    .map((p) => `${((p.x - offsetX) * 100).toFixed(3)}% ${((p.y / h) * 100).toFixed(3)}%`)
    .join(', ')})`

interface FoldStyles {
  /** Parte del anverso que sigue plana (null = completo). */
  frontClip: string | null
  frontHidden: boolean
  /** Reverso doblado; null si todavía no se levantó nada. */
  back: { transform: string; clip: string; curl: CSSProperties } | null
}

function computeFold(fold: Fold, h: number): FoldStyles {
  const corner = { x: 2, y: fold.top ? 0 : h }
  const dx = corner.x - fold.x
  const dy = corner.y - fold.y
  const dist = Math.hypot(dx, dy)
  if (dist < 1e-3) return { frontClip: null, frontHidden: false, back: null }

  // Pliegue: pasa por m y es perpendicular a n (n apunta hacia la esquina en reposo).
  const n = { x: dx / dist, y: dy / dist }
  const m = { x: (corner.x + fold.x) / 2, y: (corner.y + fold.y) / 2 }
  const rightPage: Point[] = [
    { x: 1, y: 0 },
    { x: 2, y: 0 },
    { x: 2, y: h },
    { x: 1, y: h },
  ]
  const flat = clipPolygon(rightPage, m, n, false)
  const lifted = clipPolygon(rightPage, m, n, true)
  if (lifted.length < 3 || polygonArea(lifted) < 1e-5) {
    return { frontClip: null, frontHidden: false, back: null }
  }

  // El reverso descansa en la página izquierda (espejo respecto al lomo). Reflejar en el
  // lomo y luego en el pliegue equivale a un giro más un desplazamiento.
  const angle = Math.atan2(2 * n.x * n.y, 2 * n.x * n.x - 1)
  const mn = m.x * n.x + m.y * n.y
  const tx = 2 * (1 - 2 * n.x * n.x) + 2 * mn * n.x
  const ty = -4 * n.x * n.y + 2 * mn * n.y
  const backLocal = lifted.map((p) => ({ x: 2 - p.x, y: p.y }))

  // Franja de luz y sombra junto al pliegue, en coordenadas del reverso.
  const band = clamp(dist * 0.32, 0.06, 0.55)
  const curl: CSSProperties = {
    left: `${((2 - m.x) * 100).toFixed(3)}%`,
    top: `${((m.y / h) * 100).toFixed(3)}%`,
    width: `${(band * 100).toFixed(3)}cqw`,
    transform: `translateY(-50%) rotate(${Math.atan2(n.y, -n.x).toFixed(5)}rad)`,
  }

  const flatVisible = flat.length >= 3 && polygonArea(flat) > 1e-5
  return {
    frontClip: flatVisible ? toClipPath(flat, 1, h) : null,
    frontHidden: !flatVisible,
    back: {
      transform: `translate(calc(var(--page-w) * ${tx.toFixed(5)}), calc(var(--page-w) * ${ty.toFixed(5)})) rotate(${angle.toFixed(5)}rad)`,
      clip: toClipPath(backLocal, 0, h),
      curl,
    },
  }
}

export function Magazine({ pages, indice }: MagazineProps) {
  // Cada hoja lleva dos páginas: anverso (derecha) y reverso (izquierda al pasarla).
  const sheets = useMemo(() => {
    const result: { front: ReactNode; back: ReactNode }[] = []
    for (let i = 0; i < pages.length; i += 2) {
      result.push({ front: pages[i], back: pages[i + 1] ?? null })
    }
    return result
  }, [pages])

  const total = sheets.length
  // Alto de la página medido en anchos de página.
  const [h] = useState(() => {
    const ratio = parseFloat(
      getComputedStyle(document.documentElement).getPropertyValue('--page-ratio'),
    )
    return 1 / (ratio > 0 ? ratio : 0.8258)
  })

  // Cantidad de hojas ya pasadas: 0 = portada cerrada, total = contraportada.
  const [flipped, setFlippedState] = useState(0)
  const flippedRef = useRef(0)
  const setFlipped = useCallback((f: number) => {
    flippedRef.current = f
    setFlippedState(f)
  }, [])

  const [fold, setFold] = useState<Fold | null>(null)
  const anim = useRef<Anim | null>(null)
  const frame = useRef(0)
  const gesture = useRef<Gesture | null>(null)
  const bookRef = useRef<HTMLDivElement>(null)

  // Desplazamiento de la revista (% de su ancho) según las hojas pasadas:
  // portada centrada, abierta al centro, contraportada centrada.
  const bookShift = useCallback((f: number) => (f <= 0 ? -25 : f >= total ? 25 : 0), [total])

  const restPoint = useCallback(
    (isFlipped: boolean, top: boolean): Point => ({ x: isFlipped ? 0 : 2, y: top ? 0 : h }),
    [h],
  )

  // El papel no se estira: la esquina no puede alejarse del lomo más que el largo de la hoja.
  const constrain = useCallback(
    (p: Point, top: boolean): Point => {
      let { x, y } = p
      const pull = (cx: number, cy: number, radius: number) => {
        const d = Math.hypot(x - cx, y - cy)
        if (d > radius) {
          x = cx + ((x - cx) * radius) / d
          y = cy + ((y - cy) * radius) / d
        }
      }
      pull(1, top ? 0 : h, 1)
      pull(1, top ? h : 0, Math.hypot(1, h))
      return { x, y }
    },
    [h],
  )

  // ---------- Motor de animación ----------

  const tick = useCallback(
    (now: number) => {
      const a = anim.current
      if (!a) return
      const dt = Math.min(64, now - a.last)
      a.last = now
      let finished = false

      if (a.kind === 'timed') {
        const raw = clamp((now - a.start) / a.duration, 0, 1)
        const e = a.ease(raw)
        // La esquina se levanta en arco en vez de deslizarse pegada al borde.
        const travel = Math.abs(a.target.x - a.from.x)
        const lift = Math.sin(Math.PI * e) * 0.16 * travel * (a.top ? 1 : -1)
        a.cur = constrain(
          {
            x: a.from.x + (a.target.x - a.from.x) * e,
            y: a.from.y + (a.target.y - a.from.y) * e + lift,
          },
          a.top,
        )
        finished = raw >= 1
      } else {
        const k = 1 - Math.exp(-dt / 55)
        const nx = a.cur.x + (a.target.x - a.cur.x) * k
        const ny = a.cur.y + (a.target.y - a.cur.y) * k
        a.cur = constrain({ x: nx, y: ny }, a.top)
        finished =
          a.endOnArrive && Math.hypot(a.target.x - a.cur.x, a.target.y - a.cur.y) < 0.004
      }

      if (finished) {
        anim.current = null
        if (a.commit !== null) setFlipped(a.commit)
        setFold(null)
        return
      }
      setFold((prev) =>
        prev &&
        prev.index === a.index &&
        prev.top === a.top &&
        Math.abs(prev.x - a.cur.x) < 1e-4 &&
        Math.abs(prev.y - a.cur.y) < 1e-4
          ? prev
          : { index: a.index, top: a.top, x: a.cur.x, y: a.cur.y },
      )
      frame.current = requestAnimationFrame(tick)
    },
    [constrain, setFlipped],
  )

  const run = useCallback(
    (a: Anim) => {
      anim.current = a
      cancelAnimationFrame(frame.current)
      frame.current = requestAnimationFrame(tick)
    },
    [tick],
  )

  useEffect(() => () => cancelAnimationFrame(frame.current), [])

  /** Termina de golpe la animación en curso y devuelve las hojas pasadas resultantes. */
  const settle = useCallback(() => {
    const a = anim.current
    if (a) {
      anim.current = null
      cancelAnimationFrame(frame.current)
      if (a.commit !== null) setFlipped(a.commit)
      setFold(null)
    }
    return flippedRef.current
  }, [setFlipped])

  /** Lleva la hoja hasta quedar pasada (toFlipped) o de vuelta en su sitio. */
  const turn = useCallback(
    (index: number, toFlipped: boolean, top: boolean, from?: Point) => {
      const start = from ?? restPoint(!toFlipped, top)
      const target = restPoint(toFlipped, top)
      const travel = Math.abs(target.x - start.x) / 2
      const now = performance.now()
      run({
        index,
        top,
        cur: start,
        kind: 'timed',
        from: start,
        target,
        start: now,
        duration: 260 + 640 * travel,
        ease: from ? easeOut : easeInOut,
        commit: toFlipped ? index + 1 : index,
        endOnArrive: true,
        last: now,
      })
    },
    [restPoint, run],
  )

  const next = useCallback(() => {
    const f = settle()
    if (f < total) turn(f, true, false)
  }, [settle, total, turn])

  const prev = useCallback(() => {
    const f = settle()
    if (f > 0) turn(f - 1, false, false)
  }, [settle, turn])

  const goTo = useCallback(
    (target: number) => {
      settle()
      setFlipped(clamp(target, 0, total))
    },
    [settle, setFlipped, total],
  )

  // ---------- Índice ----------

  const [menuOpen, setMenuOpen] = useState(false)
  const toolsRef = useRef<HTMLDivElement>(null)

  // El índice se cierra al hacer clic fuera de él.
  useEffect(() => {
    if (!menuOpen) return
    const onDown = (e: PointerEvent) => {
      if (e.target instanceof Node && !toolsRef.current?.contains(e.target)) setMenuOpen(false)
    }
    window.addEventListener('pointerdown', onDown, true)
    return () => window.removeEventListener('pointerdown', onDown, true)
  }, [menuOpen])

  /** Abre la revista en la página indicada (la página p queda a la vista con ⌊p/2⌋ hojas pasadas). */
  const goToPage = (pagina: number) => {
    goTo(Math.floor(pagina / 2))
    setMenuOpen(false)
  }

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (gesture.current) return
      if (e.key === 'Escape') setMenuOpen(false)
      if (e.target instanceof HTMLElement && e.target.closest('a, button, input, textarea')) {
        if (e.key === ' ' || e.key === 'Enter') return
      }
      switch (e.key) {
        case 'ArrowRight':
        case 'PageDown':
        case ' ':
          e.preventDefault()
          next()
          break
        case 'ArrowLeft':
        case 'PageUp':
          e.preventDefault()
          prev()
          break
        case 'Home':
          goTo(0)
          break
        case 'End':
          goTo(total)
          break
        case 'F11':
        case 'f':
        case 'F':
          // Pantalla completa para presentar (Esc la cierra; lo maneja el navegador)
          e.preventDefault()
          if (document.fullscreenElement) void document.exitFullscreen()
          else void document.documentElement.requestFullscreen?.()
          break
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [next, prev, goTo, total])

  // ---------- Tomar la hoja con el puntero ----------

  /** Posición del puntero en anchos de página y la hoja que tiene debajo. */
  const locate = (e: ReactPointerEvent) => {
    const book = bookRef.current
    if (!book) return null
    const rect = book.getBoundingClientRect()
    const pageW = rect.width / 2
    const x = (e.clientX - rect.left) / pageW
    const y = (e.clientY - rect.top) / pageW
    const f = flippedRef.current
    const index = x >= 1 ? f : f - 1
    const valid = x >= 0 && x <= 2 && y >= 0 && y <= h && index >= 0 && index < total
    return { x, y, index, valid, isFlipped: x < 1, rect, pageW }
  }

  const onPointerDown = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (e.button !== 0 || gesture.current) return
    if (e.target instanceof Element && e.target.closest('a, button, input, [data-no-flip]')) return
    // Una hoja que ya va sola termina de pasar antes de tomar otra.
    if (anim.current?.kind === 'timed') settle()
    const at = locate(e)
    const stage = bookRef.current?.parentElement
    if (!at || !at.valid || !stage) return
    const stageRect = stage.getBoundingClientRect()
    const bookW = at.rect.width
    e.currentTarget.setPointerCapture(e.pointerId)
    gesture.current = {
      index: at.index,
      pointerId: e.pointerId,
      wasFlipped: at.isFlipped,
      startX: e.clientX,
      startY: e.clientY,
      moved: false,
      left: stageRect.left + stageRect.width / 2 - at.pageW,
      topPx: at.rect.top,
      pageW: at.pageW,
      shift0: (bookShift(at.index) / 100) * bookW,
      shiftDelta: ((bookShift(at.index + 1) - bookShift(at.index)) / 100) * bookW,
      lastX: e.clientX,
      lastTime: e.timeStamp,
      vx: 0,
    }
  }

  const releasePeek = () => {
    const a = anim.current
    if (!a || a.kind !== 'follow' || gesture.current) return
    a.target = restPoint(a.index < flippedRef.current, a.top)
    a.endOnArrive = true
  }

  const onPointerMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    const g = gesture.current

    // Sin botón apretado: al acercarse a la orilla exterior, la esquina se asoma.
    if (!g) {
      if (e.pointerType !== 'mouse' || anim.current?.kind === 'timed') return
      const at = locate(e)
      if (!at || !at.valid) return releasePeek()
      const nearEdge = at.isFlipped ? at.x < EDGE_ZONE : at.x > 2 - EDGE_ZONE
      if (!nearEdge) return releasePeek()
      const top = at.y < h / 2
      const target = {
        x: at.isFlipped ? PEEK : 2 - PEEK,
        y: top ? PEEK : h - PEEK,
      }
      const a = anim.current
      if (a && a.index === at.index && a.top === top) {
        a.target = target
        a.endOnArrive = false
      } else if (!a) {
        const now = performance.now()
        const rest = restPoint(at.isFlipped, top)
        run({
          index: at.index,
          top,
          cur: rest,
          kind: 'follow',
          from: rest,
          target,
          start: now,
          duration: 0,
          ease: easeOut,
          commit: null,
          endOnArrive: false,
          last: now,
        })
      } else {
        releasePeek()
      }
      return
    }

    if (g.pointerId !== e.pointerId) return
    if (!g.moved) {
      if (Math.hypot(e.clientX - g.startX, e.clientY - g.startY) < DRAG_THRESHOLD) return
      g.moved = true
    }
    const dt = e.timeStamp - g.lastTime
    if (dt > 0) {
      g.vx = g.vx * 0.6 + ((e.clientX - g.lastX) / dt) * 0.4
      g.lastX = e.clientX
      g.lastTime = e.timeStamp
    }

    // La revista se desplaza mientras se pasa la portada o la contraportada; se descuenta
    // para que la esquina quede bajo el puntero.
    const px = (e.clientX - g.left - g.shift0 - g.shiftDelta) / (g.pageW - g.shiftDelta / 2)
    const py = (e.clientY - g.topPx) / g.pageW
    const a = anim.current
    if (a && a.index === g.index && a.kind === 'follow') {
      a.target = constrain({ x: px, y: py }, a.top)
      a.endOnArrive = false
    } else {
      const top = (g.startY - g.topPx) / g.pageW < h / 2
      const now = performance.now()
      const rest = restPoint(g.wasFlipped, top)
      run({
        index: g.index,
        top,
        cur: rest,
        kind: 'follow',
        from: rest,
        target: constrain({ x: px, y: py }, top),
        start: now,
        duration: 0,
        ease: easeOut,
        commit: null,
        endOnArrive: false,
        last: now,
      })
    }
  }

  const onPointerEnd = (e: ReactPointerEvent<HTMLDivElement>) => {
    const g = gesture.current
    if (!g || g.pointerId !== e.pointerId) return
    gesture.current = null
    const a = anim.current
    const held = a && a.index === g.index ? a : null

    if (!g.moved) {
      // Sin arrastre: es un clic y la hoja se pasa completa.
      if (e.type === 'pointerup') {
        turn(g.index, !g.wasFlipped, held?.top ?? false, held?.cur)
      } else if (held) {
        turn(g.index, g.wasFlipped, held.top, held.cur)
      }
      return
    }
    if (!held) return
    const stale = e.timeStamp - g.lastTime > 120
    const vx = stale || e.type !== 'pointerup' ? 0 : g.vx
    const done =
      e.type !== 'pointerup'
        ? g.wasFlipped
        : vx < -FLICK_SPEED
          ? true
          : vx > FLICK_SPEED
            ? false
            : held.cur.x < 1
    turn(g.index, done, held.top, held.cur)
  }

  // ---------- Render ----------

  const label =
    flipped === 0
      ? 'Portada'
      : flipped === total
        ? 'Contraportada'
        : `Páginas ${flipped * 2} – ${flipped * 2 + 1}`

  const progress = fold ? clamp((2 - fold.x) / 2, 0, 1) : 0
  const shift = fold
    ? bookShift(fold.index) + (bookShift(fold.index + 1) - bookShift(fold.index)) * progress
    : bookShift(flipped)

  const folded = useMemo(() => (fold ? computeFold(fold, h) : null), [fold, h])
  // Hojas con índice menor que `base` están a la izquierda; el resto, a la derecha.
  const base = fold ? fold.index : flipped

  return (
    <main className="stage">
      <div ref={toolsRef} className="tools">
        <button
          className="tool"
          onClick={() => setMenuOpen((open) => !open)}
          aria-label="Índice"
          aria-expanded={menuOpen}
          aria-controls="indice"
          title="Índice"
        >
          <span className="tool__bars" aria-hidden="true">
            <span />
            <span />
            <span />
          </span>
        </button>
        <button
          className="tool"
          onClick={() => goToPage(1)}
          disabled={flipped === 0 && !fold}
          aria-label="Ir a la portada"
          title="Ir a la portada"
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path
              d="M3.5 11.5 12 4l8.5 7.5M6 9.8V20h4.2v-5.6h3.6V20H18V9.8"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>

        {menuOpen && (
          <nav id="indice" className="index" aria-label="Índice">
            <h2 className="index__title">Índice</h2>
            <ol className="index__list">
              {indice.map((entrada) => {
                const actual = Math.floor(entrada.pagina / 2) === flipped
                return (
                  <li key={entrada.pagina}>
                    <button
                      className={`index__item${actual ? ' index__item--current' : ''}`}
                      onClick={() => goToPage(entrada.pagina)}
                    >
                      <span className="index__name">{entrada.titulo}</span>
                      <span className="index__page">{entrada.pagina}</span>
                    </button>
                  </li>
                )
              })}
            </ol>
          </nav>
        )}
      </div>

      <button
        className="nav nav--prev"
        onClick={prev}
        disabled={flipped === 0}
        aria-label="Página anterior"
      >
        ‹
      </button>

      <div
        ref={bookRef}
        className={`book${gesture.current?.moved ? ' book--grabbing' : ''}`}
        style={{ transform: `translateX(${shift}%)` }}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerEnd}
        onPointerCancel={onPointerEnd}
        onPointerLeave={releasePeek}
      >
        {sheets.map((sheet, i) => {
          const folding = folded !== null && fold?.index === i
          // Solo se dibujan las hojas de arriba de cada lado y la que queda debajo al doblar.
          const frontVisible = i >= base && i <= base + 1 && !(folding && folded.frontHidden)
          const backVisible = folding ? folded.back !== null : i === base - 1

          const frontStyle: CSSProperties = {
            zIndex: total - i,
            visibility: frontVisible ? 'visible' : 'hidden',
          }
          const backStyle: CSSProperties = {
            zIndex: folding ? total + 2 : i + 1,
            visibility: backVisible ? 'visible' : 'hidden',
          }
          const back = folding ? folded.back : null

          return (
            <div key={i} className="sheet">
              <div className="leaf leaf--front" style={frontStyle}>
                <div
                  className="page page--front"
                  style={folding && folded.frontClip ? { clipPath: folded.frontClip } : undefined}
                >
                  {sheet.front}
                </div>
              </div>
              <div className={`leaf leaf--back${back ? ' leaf--folding' : ''}`} style={backStyle}>
                <div
                  className="page page--back"
                  style={back ? { transform: back.transform, clipPath: back.clip } : undefined}
                >
                  {sheet.back}
                  {back && <div className="page__curl" style={back.curl} />}
                </div>
              </div>
            </div>
          )
        })}
      </div>

      <button
        className="nav nav--next"
        onClick={next}
        disabled={flipped === total}
        aria-label="Página siguiente"
      >
        ›
      </button>

      <div className="status">{label}</div>
    </main>
  )
}
