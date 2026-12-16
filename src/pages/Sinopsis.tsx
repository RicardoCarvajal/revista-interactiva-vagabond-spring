import type { ReactNode } from 'react'
import tapaTomo1 from '../assets/tapa-tomo-1.jpg'
import tapaTomo2 from '../assets/tapa-tomo-2.jpg'

/*
 * Sinopsis de los dos primeros tomos, traducidas de documentos/Synopsis-*.doc,
 * y anuncio del próximo libro. Cada sinopsis abre con una página con la tapa del libro
 * (recortada de documentos/tapa-*.pdf, edición en español). El texto se reparte a mano:
 * cada SALTO empieza una página nueva; si se alarga un texto hay que comprobar que quepa.
 */

type Bloque = { p: string } | { sub: string } | { cita: string } | { salto: true }

interface Libro {
  etiqueta: string
  titulo: string
  /** Imagen de la tapa y título con el que aparece en ella. */
  tapa: string
  tituloTapa: string
  bloques: Bloque[]
}

const SALTO: Bloque = { salto: true }

const libros: Libro[] = [
  {
    etiqueta: 'Tomo uno · Sinopsis',
    titulo: 'Fleeing into The Fall',
    tapa: tapaTomo1,
    tituloTapa: 'Huyendo hacia el otoño',
    bloques: [
      {
        p: 'En 1935, John Devlin es un idealista recién graduado en Derecho y piloto aficionado que ha sufrido la muerte de su mejor amigo, un navajo, y la de su novia mexicana. John rechaza un empleo mejor pagado para aceptar un puesto en la oficina del fiscal general de Arizona, con la esperanza de combatir la corrupción.',
      },
      {
        p: 'Localiza a un contador del Estado que le confiesa oscuros secretos. El supervisor de John, un perseguidor del crimen reconocido en todo el país, está involucrado en secreto con el crimen organizado. Cuando John está a punto de lograr las acusaciones formales, encuentra al contador brutalmente asesinado. Corre a su casa y halla a su padre también asesinado y a su madre fuera de sí. Se ve obligado a abandonar Estados Unidos.',
      },
      SALTO,
      {
        p: 'Tras escapar de un intento de asesinato, John llega a Marruecos y se abre camino hasta Sevilla, donde conoce a una joven pareja, Manuel y Rosa. La dominante madre de Manuel lo ha torturado mentalmente toda su vida; él vive con sus abuelos aristócratas mientras estudia Derecho en Sevilla. Rosa es una muchacha tímida que vive con sus tíos anarquistas en un barrio obrero.',
      },
      {
        p: 'John se hace amigo inseparable de Manuel, pero no puede evitar enamorarse de Rosa. Las señales del conflicto civil están por todas partes mientras el orden social comienza a desintegrarse. Manuel deja Sevilla para ocuparse de asuntos familiares en su tierra, Río Tinto, una importante localidad minera al norte. John se queda a solas con Rosa.',
      },
      SALTO,
      {
        p: 'Al acercarse el verano, John comprende que debe marcharse. Ama a Rosa, pero no puede traicionar a Manuel. Decide partir sin despedirse. Sin embargo, camino de la estación de tren, se encuentra con Rosa en la calle. Rosa se niega a dejarlo ir. Por fin se declaran el amor que tanto tiempo habían reprimido y se casan dos semanas después.',
      },
      {
        p: 'Poco después estalla el alzamiento militar fascista. Rosa y John están con los tíos de ella en su apartamento del quinto piso, a la espera del ataque de los feroces moros del Ejército de África de Franco. Después de que un francotirador cercano dispara contra su formación, los moros comienzan a masacrar a la población civil.',
      },
      SALTO,
      {
        p: 'Al oír que la matanza se acerca desde abajo, los tíos de Rosa le suplican a John que la salve. Los moros irrumpen y asesinan a la pareja de ancianos. Dos de ellos encuentran a John y a Rosa escondidos, pero John los mata y ambos escapan a la casa de los padres de ella, en Río Tinto.',
      },
      {
        p: 'Tras tomar Sevilla, los moros marchan hacia el norte. Los dirige «El Serpiente», cuya marca son dos disparos muy juntos en sus víctimas, semejantes a la mordedura de una serpiente. Su ejército avanza hacia Río Tinto violando y asesinando a su paso.',
      },
      {
        p: 'El día del cumpleaños de Manuel, su padre, médico, muere bajo el fuego de un avión fascista cuando regresaba a casa después de atender un parto. Con esta pérdida, los continuos reproches de su madre y la traición de Rosa y John, Manuel está desesperado. Acude a una adivina gitana, con trágicos resultados, y huye en la noche.',
      },
      SALTO,
      {
        p: 'Tras la caída de Río Tinto, John y Rosa intentan impedir que El Serpiente ejecute a los padres de ella. El Serpiente fija entonces su atención en Rosa y avanza hacia ella. John interviene y deja en ridículo al moro. La llegada de su superior, un oficial poco comprensivo, impide que El Serpiente mate a John, y este jura vengarse de la humillación.',
      },
      {
        p: 'John y Rosa están ahora a salvo y esperan comenzar su vida juntos, pues parece que la guerra terminará pronto. Sin embargo, la guerra que continúa y el conflicto civil siguen siendo nubarrones en su horizonte.',
      },
      {
        cita: 'La historia continúa en el segundo libro de la saga, Winter in the Fist of the Lord.',
      },
    ],
  },
  {
    etiqueta: 'Tomo dos · Sinopsis',
    titulo: 'Winter in the Fist of the Lord',
    tapa: tapaTomo2,
    tituloTapa: 'El invierno en el puño del Señor',
    bloques: [
      { sub: 'Primera parte' },
      {
        p: 'En 1975, J. C. Devlin, un abogado cínico y corrupto, al enterarse de la muerte de Francisco Franco recuerda su antigua vida de idealismo y la pérdida de su esposa, Rosa. Devlin sufre un infarto y cae al suelo.',
      },
      { sub: 'Segunda parte' },
      {
        p: 'En 1938, John y Rosa tienen una hija pequeña, Andrea. Los fascistas locales hacen desfilar a unas mujeres de izquierda por Río Tinto. John, que se siente culpable por no haber actuado en el pasado, se les enfrenta. Un fascista se dispone a disparar contra una de las mujeres; John interviene y el hombre muere por su propia arma.',
      },
      SALTO,
      {
        p: 'John, Rosa y Andrea huyen con sus perseguidores pisándoles los talones. John envía a su familia a un convento para protegerla, pero él es capturado. Antes de que puedan ejecutarlo, lo rescata una guerrilla anarquista. Al día siguiente, el grupo es rodeado por los moros que comanda El Serpiente. Solo John y la líder del grupo, Elena, sobreviven al asalto, que dura todo el día. Aun así, los moros sufren numerosas bajas y se atrincheran a la espera de refuerzos para reanudar el ataque a la mañana siguiente.',
      },
      {
        p: 'Elena seduce a John en su «última noche con vida». Al amanecer llega una gran fuerza anarquista al mando del tristemente célebre «El Lobo» y aniquila a los moros, pero El Serpiente escapa. La fuerza avanza hacia el convento.',
      },
      SALTO,
      {
        p: 'Manuel, el exprometido de Rosa, forma parte de la fuerza anarquista. Trastornado, se oculta, imagina que una joven monja es Rosa y la mata. Indignado, El Lobo ordena que Manuel sea ejecutado. John, que acaba de saber de Manuel, suplica en vano que le perdonen la vida. Elena, enamorada de John y ahora rechazada, se ofrece a ejecutarlo. Se lo lleva al bosque y resuena un disparo.',
      },
      {
        p: 'Los servicios de inteligencia brindan la oportunidad de asestar un golpe demoledor a las fuerzas de Franco. Los anarquistas lo apuestan todo a un ataque coordinado, pero son traicionados. Su ejército es aplastado y los restos huyen hacia Barcelona.',
      },
      SALTO,
      {
        p: 'En la confusión, John intenta robar un avión fascista, pero El Serpiente lo detiene. Luchan y John lo hiere de muerte. John despega con su familia en el avión. En su último acto, El Serpiente dispara y lo inutiliza. El avión realiza un aterrizaje forzoso en las afueras de Barcelona.',
      },
      {
        p: 'Cuando Barcelona está a punto de caer, John se reúne con El Lobo. Rosa, que ha salido a buscar comida, es arrestada. En la prisión se encuentra con Manuel, a quien Elena —una traidora— perdonó la vida y envió a Barcelona con información para traicionar a los anarquistas. Manuel viola y estrangula a Rosa. Al ver lo que ha hecho, recobra la cordura y se marcha lleno de remordimiento y arrepentimiento.',
      },
      SALTO,
      {
        p: 'El Lobo intenta rescatar a Rosa. Mientras se abre paso luchando por la prisión, lo detiene Elena, que jura vengarse de John por su amor no correspondido, y lo mata de un disparo. John, tras dejar a Andrea con una mujer de confianza, lo sigue y encuentra muertos a El Lobo y a Rosa.',
      },
      {
        p: 'John regresa justo cuando una bomba fascista destruye el refugio. Excava frenéticamente entre los escombros y encuentra la mano de un bebé. Deshecho por el dolor, escapa mientras los tanques de Franco entran en la ciudad.',
      },
      {
        p: 'Vuelve a Estados Unidos convertido en un hombre amargado, la antítesis de todo aquello por lo que luchó en su juventud: un hombre corrupto y despreciable cuyo mundo se derrumba en 1975, cuando se ve obligado a replantearse su vida.',
      },
      SALTO,
      { sub: 'Tercera parte' },
      {
        p: 'John despierta con graves daños en el corazón y comprende que debe volver a España para recuperar a la persona que una vez fue. Llega a Sevilla y descubre que el bebé muerto entre los escombros del refugio no era su hija. Quizá siga viva.',
      },
      {
        p: 'John vuelve al bar donde conoció a Manuel y a Rosa y allí conoce a una periodista, Nuria. Pensando que sería una gran historia para impulsar su carrera, ella acepta ayudarlo a encontrar a su hija. Sin que John lo sepa, Manuel también estaba sentado en el bar: había ido cada noche desde la muerte de Franco, esperando que John acabara por regresar. Manuel comienza a seguir a John adondequiera que va.',
      },
      SALTO,
      {
        p: 'Nuria viaja a Río Tinto y luego a Barcelona. Al examinar unos documentos, queda atónita ante lo que descubre. De vuelta en Sevilla, le deja a John un mensaje para que se reúna con ella en su casa. Nuria encara a su madre, quien admite que en realidad es Elena.',
      },
      {
        p: 'En Barcelona, Elena necesitaba un bebé para pasar inadvertida entre los refugiados. Encontró a una mujer muerta con su hija pequeña y se llevó sus documentos de identidad junto con la niña muerta. Pero después volvió al refugio y se llevó a Andrea —Nuria—, dejando allí a la niña muerta justo cuando la casa estallaba. Criar a la hija de John fue para ella una dulce venganza; matarla ahora sería una venganza aún mejor.',
      },
      SALTO,
      {
        p: 'Andrea —Nuria— queda paralizada mientras Elena la acecha con un cuchillo. John, que escuchaba en la puerta, interviene. Le arranca el cuchillo de la mano de un golpe y habla, manifestando su propia redención e implorando a Elena que se una a él. Elena recoge el cuchillo y se dispone a lanzarlo. Manuel, que seguía a John, interviene y mata a Elena, salvándole así la vida a John.',
      },
      {
        p: 'Manuel confiesa haber matado a Rosa. Le suplica a John que lo mate y lo libere de la culpa. John se niega y lo perdona. Mientras John y su hija se abrazan, Manuel se aleja en la noche.',
      },
      { sub: 'Epílogo' },
      {
        p: 'En 1978, Manuel, recién casado y esperando un bebé, recibe con pesar la noticia de que John ha muerto. Sin embargo, también es feliz, pues fue perdonado y tiene paz interior.',
      },
    ],
  },
]

function renderBloque(bloque: Bloque, key: number): ReactNode {
  if ('p' in bloque) return <p key={key}>{bloque.p}</p>
  if ('sub' in bloque) return <h3 key={key} className="saga__sub">{bloque.sub}</h3>
  if ('cita' in bloque) return <p key={key} className="saga__quote">{bloque.cita}</p>
  return null
}

/** Frases del próximo libro, tal como las entregó el autor. */
const frasesProximoLibro = [
  'Su voz dijo hasta luego, pero sus ojos dijeron “adiós”.',
  'La lengua no tiene acero, pero puede atravesar el corazón de un niño.',
  'Hay encuentros que no se planean, pero se sienten.',
  'El agua salada cura, el sudor, las lágrimas y el mar',
]

/** Anuncio del próximo libro. */
function Proximamente({ folio }: { folio: number; 'data-indice'?: string }) {
  return (
    <article className="saga next-book">
      <p className="saga__kicker">Próximamente</p>
      <h2 className="next-book__title">The Seventh Book of Plenitudes</h2>
      <p className="next-book__note">El próximo libro, por salir</p>
      <ul className="next-book__quotes">
        {frasesProximoLibro.map((frase) => (
          <li key={frase}>{frase}</li>
        ))}
      </ul>
      <span className="blank-page__folio">{folio}</span>
    </article>
  )
}

/** Páginas de las sinopsis y del próximo libro, numeradas a partir de `primerFolio`. */
export function sinopsisPages(primerFolio: number): ReactNode[] {
  const result: ReactNode[] = []
  for (const libro of libros) {
    // Parte los bloques del libro en páginas.
    const paginas: Bloque[][] = [[]]
    for (const bloque of libro.bloques) {
      if ('salto' in bloque) paginas.push([])
      else paginas[paginas.length - 1].push(bloque)
    }
    // Página de apertura: título y tapa del libro.
    result.push(
      <article className="saga book-opening" data-indice={`${libro.etiqueta.split(' · ')[0]}: ${libro.titulo}`}>
        <header className="saga__header">
          <p className="saga__kicker">{libro.etiqueta}</p>
          <h2 className="saga__title saga__title--book">{libro.titulo}</h2>
        </header>
        <figure className="book-opening__figure">
          <img
            className="book-opening__cover"
            src={libro.tapa}
            alt={`Tapa del libro «${libro.tituloTapa}», de Max Taylor`}
            draggable={false}
          />
          <figcaption>Edición en español: «{libro.tituloTapa}»</figcaption>
        </figure>
        <span className="blank-page__folio">{primerFolio + result.length}</span>
      </article>,
    )
    for (const bloques of paginas) {
      result.push(
        <article className="saga">
          <p className="saga__running">{libro.titulo}</p>
          <div className="saga__body">{bloques.map(renderBloque)}</div>
          <span className="blank-page__folio">{primerFolio + result.length}</span>
        </article>,
      )
    }
  }
  result.push(
    <Proximamente
      folio={primerFolio + result.length}
      data-indice="Próximamente: The Seventh Book of Plenitudes"
    />,
  )
  return result
}
