import type { ReactNode } from 'react'

/*
 * «¿Qué es la saga?»: texto de documentos/que-es-la-saga.docx, repartido a mano en páginas.
 * Cada entrada de `paginas` es una página; si se alarga un texto hay que comprobar que quepa.
 */

interface PaginaSaga {
  parrafos: ReactNode[]
  /** Frase destacada al pie de la página. */
  cita?: string
}

const paginas: PaginaSaga[] = [
  {
    parrafos: [
      <>
        La saga de La Primavera Vagabunda ofrece al lector una apasionante aventura entre dos
        culturas profundamente diferentes: el personaje principal proviene de un país joven,
        Estados Unidos, y llega al viejo continente, donde se encuentra con España.
      </>,
      <>
        Por un lado, nos sumergimos en la cultura americana, «El Nuevo Mundo», con los vaqueros
        del salvaje oeste desértico de Arizona, que en ese entonces, durante los años 1930,
        estaban enfocados en desarrollar una infraestructura moderna a pesar de la Gran Depresión
        de 1929. Y simultáneamente, en el viejo continente, «España» atravesaba uno de los
        períodos de agitación más intensa y sangrienta, que culminó con tres años de guerra civil
        y el triunfo de los rebeldes nacionalistas bajo el mando del general Franco.
      </>,
    ],
  },
  {
    parrafos: [
      <>
        A través de esta magnífica y exquisita historia podemos apreciar una profunda y detallada
        investigación histórica que recrea con sabiduría los diferentes aspectos de la sociedad
        española de la época: los marcados enfrentamientos de los distintos bandos, tanto
        comunistas como de facciones de la derecha, durante el gobierno de turno, así como las
        profundas divisiones ideológicas y la controvertida posición de la Iglesia católica con
        respecto al conflicto.
      </>,
      <>
        Asimismo, esta novela nos muestra la gran autoridad de la Iglesia católica en la conducta
        cotidiana de la sociedad española y su gran influencia en las creencias de la época, que
        dio como resultado una sociedad sumida en el temor, el fanatismo y una lucha constante por
        la aprobación social y la supervivencia.
      </>,
    ],
  },
  {
    parrafos: [
      <>
        Nuestro protagonista es amenazado de muerte por la mafia italoamericana, razón por la cual
        es perseguido, pero logra contra todo pronóstico escapar del país y llegar a tierras
        andaluzas. Y, a pesar de hablar español, desconocía la cultura de esta antigua
        civilización, que luego será escenario de una cruenta guerra civil en la que se verá
        envuelto.
      </>,
      <>
        La importancia de esta trilogía está en la riqueza de su narrativa, que no nos limita sólo
        a una época: nos relata e ilustra historias de amor, violencia, lealtades y traiciones que
        se entrelazan en el tiempo.
      </>,
      <>
        Los personajes «Vagabond» se enfrentan a dilemas que ponen a prueba la convicción de sus
        ideales y la lealtad de sus sentimientos, encrucijadas éticas a las que son arrastrados
        por circunstancias incontrolables.
      </>,
    ],
  },
  {
    parrafos: [
      <>
        Cada suceso o acontecimiento plantea nuevas interrogantes, que despiertan en el lector la
        curiosidad de conocer el destino o desenlace de la historia de cada personaje. Y esa es
        una de las tantas razones por las que la historia te atrapa. Momentos en los que comienzan
        a aparecer respuestas a interrogantes que sacian la curiosidad lectora y que aumentan la
        tensión a medida que avanza la trama. Lo que deja al lector intrigado y con ganas de saber
        qué les sucederá finalmente a los protagonistas.
      </>,
    ],
    cita: 'Cada suceso plantea nuevas interrogantes',
  },
  {
    parrafos: [
      <>
        Los dos primeros libros de la «saga Vagabond» no sólo cuentan una historia: construyen
        minuciosamente un mundo al que el lector es transportado y en el que se involucra
        emocionalmente de manera profunda con los personajes, lo que le genera curiosidad y
        expectativa sobre el desenlace de la historia. De hecho, los personajes están tan bien
        definidos y descritos que llevan a pensar, sin lugar a duda, que existieron en la
        realidad. Por esta razón, al terminar cada volumen surge inevitablemente el deseo de
        seguir leyendo. La intriga, el destino de los personajes y las consecuencias de todo lo
        sucedido hacen que llegar al tercer y último libro sea una verdadera necesidad: descubrir
        cómo terminará esta compleja historia y, sobre todo, qué precio tendrán que pagar los
        protagonistas por sus buenas o malas decisiones.
      </>,
    ],
  },
  {
    parrafos: [
      <>
        Vagabond Spring es una trilogía mágica que combina historia documentada, amplia cultura
        internacional, conflictos históricos reales y emociones humanas reales, lo que la hace
        única en su género y produce en el lector el deseo de continuar con la historia, al punto
        de que al final de cada libro surgen las inevitables interrogantes: ¿qué sucederá después?
        y ¿cómo terminará finalmente esta épica aventura?
      </>,
      <>
        La curiosidad es el combustible que mantiene la llama en esta saga, y ese talento lo tiene
        Max Taylor, que logra que, al culminar cada volumen, el lector tenga el incontrolable
        deseo de continuar leyendo, despertando en su público la intriga por el destino de los
        personajes de la historia.
      </>,
    ],
    cita: 'La curiosidad es el combustible que mantiene la llama en esta saga',
  },
  {
    parrafos: [
      <>
        Llegar al tercer y último libro se convertirá en una verdadera necesidad: descubrir el
        desenlace de esta maravillosa y a la vez interesante historia.
      </>,
      <>
        La trilogía The Vagabond Spring te transportará a un mundo lleno de aventuras, intriga,
        pasión y expectativa constante que te llenará de emoción de comienzo a fin.
      </>,
    ],
    cita: '¿Cómo terminará finalmente esta épica aventura?',
  },
]

/** Páginas de «¿Qué es la saga?», numeradas a partir de `primerFolio`. */
export function sagaPages(primerFolio: number): ReactNode[] {
  return paginas.map((pagina, i) => (
    <article
      className={`saga${i === 0 ? ' saga--first' : ''}`}
      data-indice={i === 0 ? '¿Qué es la saga?' : undefined}
    >
      {i === 0 ? (
        <header className="saga__header">
          <p className="saga__kicker">Saga Vagabond Spring</p>
          <h2 className="saga__title">¿Qué es la saga?</h2>
        </header>
      ) : (
        <p className="saga__running">¿Qué es la saga?</p>
      )}

      <div className="saga__body">
        {pagina.parrafos.map((parrafo, j) => (
          <p key={j}>{parrafo}</p>
        ))}
      </div>

      {pagina.cita && <p className="saga__quote">{pagina.cita}</p>}

      <span className="blank-page__folio">{primerFolio + i}</span>
    </article>
  ))
}
