import type { ReactNode } from 'react'

/*
 * Sección final: «Actividad de la corporación en relación al mundo de la literatura».
 * Las ilustraciones son dibujos provisionales hechos en SVG; para usar una imagen real,
 * reemplaza el <svg> correspondiente por un <img> dentro del mismo .activity__art.
 */

const TITULO = 'Actividad de la corporación en relación al mundo de la literatura'

const trazo = {
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 2.2,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
} as const

/** Manuscrito con un signo de interrogación: «no sé cómo publicarlo». */
const ArteManuscrito = () => (
  <svg viewBox="0 0 64 64" aria-hidden="true" {...trazo}>
    <path d="M18 8h20l10 10v38H18z" />
    <path d="M38 8v10h10" />
    <path d="M27 30a6 6 0 1 1 9 5c-2 1.3-3 2.5-3 5" />
    <path d="M33 46v.5" />
  </svg>
)

/** Calendario con un 6: taller de seis meses. */
const ArteCalendario = () => (
  <svg viewBox="0 0 64 64" aria-hidden="true" {...trazo}>
    <rect x="10" y="14" width="44" height="40" rx="3" />
    <path d="M10 25h44M21 9v10M43 9v10" />
    <path d="M37 32c-6 1-9 5-9 10a5 5 0 1 0 5-5c-2 0-4 1-5 3" />
  </svg>
)

/** Libro abierto del que sale luz. */
const ArteLibro = () => (
  <svg viewBox="0 0 64 64" aria-hidden="true" {...trazo}>
    <path d="M32 34c-6-4-13-5-22-4v22c9-1 16 0 22 4 6-4 13-5 22-4V30c-9-1-16 0-22 4z" />
    <path d="M32 34v22" />
    <path d="M32 8v12M17 13l6 9M47 13l-6 9" />
  </svg>
)

/** Conferenciante en el atril, frente al público. */
const ArteConferencia = () => (
  <svg viewBox="0 0 64 64" aria-hidden="true" {...trazo}>
    <circle cx="32" cy="10" r="5" />
    <path d="M23 26c1-6 4-8 9-8s8 2 9 8" />
    <path d="M19 26h26v5H19zM28 31v9h8v-9" />
    <path d="M6 58c0-5 3-8 7-8s7 3 7 8M25 58c0-5 3-8 7-8s7 3 7 8M44 58c0-5 3-8 7-8s7 3 7 8" />
    <circle cx="13" cy="45" r="3" />
    <circle cx="32" cy="46" r="3" />
    <circle cx="51" cy="45" r="3" />
  </svg>
)

/** Paquete de envío: venta en Amazon. */
const ArtePaquete = () => (
  <svg viewBox="0 0 64 64" aria-hidden="true" {...trazo}>
    <path d="M32 8l22 11v26L32 56 10 45V19z" />
    <path d="M10 19l22 11 22-11M32 30v26" />
    <path d="M21 13.5l22 11v8" />
  </svg>
)

/** Ventana de navegador con un carrito: tienda web. */
const ArteTienda = () => (
  <svg viewBox="0 0 64 64" aria-hidden="true" {...trazo}>
    <rect x="8" y="10" width="48" height="44" rx="3" />
    <path d="M8 20h48M14 15h.5M20 15h.5" />
    <path d="M18 28h5l4 13h15l3-9H25" />
    <circle cx="29" cy="46" r="1.8" />
    <circle cx="40" cy="46" r="1.8" />
  </svg>
)

/** Libros en un estante: la editorial. */
const ArteEditorial = () => (
  <svg viewBox="0 0 64 64" aria-hidden="true" {...trazo}>
    <rect x="12" y="14" width="9" height="36" />
    <rect x="21" y="20" width="8" height="30" />
    <path d="M33 22l8-3 10 30-8 3z" />
    <path d="M8 54h48M15 22h3M24 27h2" />
  </svg>
)

const pasos: { arte: ReactNode; texto: string }[] = [
  { arte: <ArteManuscrito />, texto: 'Quien necesite publicar su libro y no sepa cómo hacerlo' },
  { arte: <ArteCalendario />, texto: 'puede comprar un taller de acompañamiento de seis meses,' },
  {
    arte: <ArteLibro />,
    texto: 'donde recibirá las instrucciones y vías para poder darle luz y vida a su libro.',
  },
]

/** Páginas de la sección, numeradas a partir de `primerFolio`. */
export function actividadPages(primerFolio: number): ReactNode[] {
  const contenidos: ReactNode[] = [
    // Apertura
    <div className="activity__opening">
      <p className="saga__kicker">La corporación</p>
      <h2 className="activity__title">{TITULO}</h2>
      <p className="activity__byline">Vagabond Spring &amp; Max Taylor Corporation</p>
    </div>,

    // Distribución
    <>
      <p className="saga__running">La corporación</p>
      <h3 className="activity__heading">Distribución de las obras de su propiedad</h3>
      <ul className="activity__steps activity__steps--channels">
        <li>
          <div className="activity__art">
            <ArtePaquete />
          </div>
          <p>
            <span className="activity__channel">Amazon</span>
          </p>
        </li>
        <li>
          <div className="activity__art">
            <ArteTienda />
          </div>
          <p>
            <span className="activity__channel">Web Shop</span>
            <a href="https://www.vagabondspring.org" target="_blank" rel="noreferrer">
              www.vagabondspring.org
            </a>
          </p>
        </li>
        <li>
          <div className="activity__art">
            <ArteEditorial />
          </div>
          <p>
            <span className="activity__channel">Editorial Libros del Aire</span>
            España · Director: Carlos Alcorta
          </p>
        </li>
      </ul>
    </>,

    // Talleres
    <>
      <p className="saga__running">La corporación</p>
      <h3 className="activity__heading">Talleres de acompañamiento para publicar tu libro</h3>
      <ol className="activity__steps">
        {pasos.map((paso, i) => (
          <li key={i}>
            <div className="activity__art">{paso.arte}</div>
            <p>{paso.texto}</p>
          </li>
        ))}
      </ol>
    </>,

    // Otras actividades
    <>
      <p className="saga__running">La corporación</p>
      <h3 className="activity__heading">Otras actividades a realizarse</h3>
      <div className="activity__feature">
        <div className="activity__art activity__art--large">
          <ArteConferencia />
        </div>
        <p>Conferencias en relación a los libros, su historia y reflexiones.</p>
      </div>
    </>,
  ]

  return contenidos.map((contenido, i) => (
    <article className="saga activity" data-indice={i === 0 ? 'Actividad de la corporación' : undefined}>
      {contenido}
      <span className="blank-page__folio">{primerFolio + i}</span>
    </article>
  ))
}
