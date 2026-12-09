import portada from '../assets/portada.jpeg'

const tomos = [
  { etiqueta: 'Tomo uno', titulo: 'Fleeing into The Fall' },
  { etiqueta: 'Tomo dos', titulo: 'Winter in the Fist of the Lord' },
  { etiqueta: 'Tomo tres', titulo: 'Exiled Summer' },
]

/** Portada: el título arriba a la izquierda sobre la imagen y el resto en una franja a la derecha. */
export function Cover() {
  return (
    <div className="cover">
      <div
        className="cover__image"
        style={{ backgroundImage: `url(${portada})` }}
        role="img"
        aria-label="Un rayo cae sobre una carretera en el desierto bajo un cielo rojo"
      />

      <h1 className="cover__title">
        <span className="cover__saga">Saga</span>
        Vagabond Spring
      </h1>

      <div className="cover__band">
        <p className="cover__byline">Vagabond Spring Corporation &amp; Max Taylor</p>
        <ol className="cover__tomos">
          {tomos.map((tomo) => (
            <li key={tomo.etiqueta}>
              <span className="cover__tomo-label">{tomo.etiqueta}</span>
              <span className="cover__tomo-title">
                Vagabond Spring: <em>{tomo.titulo}</em>
              </span>
            </li>
          ))}
        </ol>
        <p className="cover__url">
          {/* En Electron, main.ts abre este enlace en el navegador del sistema. */}
          <a href="https://www.vagabondspring.org" target="_blank" rel="noreferrer">
            www.vagabondspring.org
          </a>
        </p>
      </div>
    </div>
  )
}

/** Contraportada: la misma imagen de la portada, sin textos. */
export function BackCover() {
  return (
    <div className="cover">
      <div
        className="cover__image cover__image--plain"
        style={{ backgroundImage: `url(${portada})` }}
        role="img"
        aria-label="Un rayo cae sobre una carretera en el desierto bajo un cielo rojo"
      />
    </div>
  )
}
