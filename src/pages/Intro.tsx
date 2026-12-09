const equipo = [
  { nombre: 'Max Taylor', cargo: 'CEO' },
  { nombre: 'Catalina Magallanes', cargo: 'Agente literaria' },
]

/** Página 2: introducción a la saga y equipo. */
export function Intro() {
  return (
    <article className="intro">
      <h2 className="intro__title">Introducción</h2>

      <div className="intro__body">
        <p>
          Vagabond Spring es un viaje entre dos continentes y dos países: una historia que cruza
          fronteras, une culturas y entrelaza vidas a través de la amistad, el amor y las
          convicciones.
        </p>
        <p>
          El recorrido atraviesa el suceso que marcó a la sociedad española a partir de la década
          de 1930, la Guerra Civil, y continúa con el regreso a Arizona. Cuarenta años después,
          los protagonistas vuelven a España, donde el poder del amor y la amistad logra vencer
          todo rencor y la redención se convierte en su mayor valor.
        </p>
      </div>

      <section className="intro__team">
        <h3 className="intro__team-title">Equipo</h3>
        <ul>
          {equipo.map((persona) => (
            <li key={persona.nombre}>
              <span className="intro__name">{persona.nombre}</span>
              <span className="intro__role">{persona.cargo}</span>
            </li>
          ))}
        </ul>
      </section>

      <span className="blank-page__folio">2</span>
    </article>
  )
}
