import type { ReactNode } from 'react'
import fotoMax from '../assets/foto-max-taylor.jpg'
import fotoCatalina from '../assets/foto-catalina-magallanes.jpg'

/*
 * Biografías de Max Taylor y Catalina Magallanes, tomadas de documentos/biografia-*.docx.
 * Cada biografía abre con una página con la foto (en blanco y negro) y sigue con el texto,
 * repartido a mano: cada entrada de `paginas` es una página; si se alarga un texto hay que
 * comprobar que quepa.
 */

interface Biografia {
  etiqueta: string
  nombre: string
  foto: string
  paginas: ReactNode[]
}

const biografias: Biografia[] = [
  {
    etiqueta: 'El autor',
    nombre: 'Max Taylor',
    foto: fotoMax,
    paginas: [
      <>
        <p>
          Max Taylor nació en Phoenix, Arizona, Estados Unidos, el 7 de noviembre de 1963. Es
          licenciado en Historia y Ciencias Políticas por la Universidad Estatal de Arizona (ASU),
          en Tempe (Arizona); posee el título de Juris Doctor por la Universidad del Sur de
          California (USC), en Los Ángeles; realizó un máster en Comunidades Europeas por la
          Universidad Pontificia Comillas (ICADE), en Madrid, y un MBA internacional por la
          Thunderbird School of Global Management, en Glendale (Arizona).
        </p>
        <p>
          Fue profesor de Economía y Derecho en el Arizona Business College de 1993 a 1997 y
          docente en una escuela bilingüe de un barrio desfavorecido de Phoenix de 1995 a 2005.
          Suma más de dos décadas de ejercicio como abogado de la empresa familiar, en asuntos
          inmobiliarios y del sector comercial.
        </p>
      </>,
      <>
        <p>
          A los diecinueve años viajó a España y se enamoró de la cultura del país, de sus
          ciudades y, especialmente, de la historia de la Guerra Civil española, a la que dedicó
          una profunda investigación teórica y de campo, entrevistando a numerosas personas que de
          alguna forma fueron víctimas directas o indirectas del grave suceso que marcó la vida y
          el carácter del país.
        </p>
        <p>
          Esta curiosidad lo llevó a crear una saga minuciosamente elaborada que entrelaza sus
          propias raíces estadounidenses —específicamente Phoenix, Arizona— con una España que
          estudió y vivió en profundidad y con el corazón: su historia, sus ciudades milenarias,
          sus pueblos llenos de misterio y las particularidades de una cultura atravesada por la
          división que creó el conflicto y por la fuerte influencia de la Iglesia católica; el
          laberinto político y sus luchas de poder; las innumerables leyendas y la historia que
          definen a este país extraordinario.
        </p>
      </>,
      <>
        <p>
          Lo cautivaron la cultura andaluza, su idiosincrasia, el folclore, la cerveza Cruzcampo,
          el tapeo y el jamón ibérico.
        </p>
        <p>
          Su investigación abarca más de treinta libros sobre la Guerra Civil española, el
          anarquismo español, la Falange y la influencia soviética en la Segunda República. A la
          vez, fue entrevistando a decenas de personas, desde catedráticos universitarios hasta
          excombatientes y testigos directos de los hechos.
        </p>
        <p>
          Viajó a Benalup, entonces conocido como Casas Viejas, donde entrevistó a familiares de
          las víctimas de la masacre perpetrada por las fuerzas del Gobierno en 1933.
        </p>
      </>,
      <>
        <p>
          Toda esa trayectoria y pasión se convirtió en una saga que en la actualidad conforman
          dos libros listos para su publicación y un tercero en camino. Los tres logran plasmar de
          forma extraordinaria la realidad de la vida, los sucesos y los lugares de la España de
          aquella época.
        </p>
        <p className="saga__quote">
          Lo que nació como la idea de un único libro sobre un estadounidense en España acabó
          convirtiéndose en una saga que abarca países y décadas.
        </p>
      </>,
      <>
        <p>
          Max Taylor es un viajero apasionado: como buen investigador y curioso, ha recorrido
          muchos y variados países en distintos continentes a lo largo de su vida. Es un
          incansable amante de los buenos libros y las buenas películas, y España le dejó un buen
          legado: el placer del buen vino.
        </p>
        <p>
          Actualmente reside en Phoenix, Arizona, Estados Unidos, de donde es originario y donde
          están las raíces de su familia estadounidense.
        </p>
      </>,
    ],
  },
  {
    etiqueta: 'La agente literaria',
    nombre: 'Catalina Magallanes',
    foto: fotoCatalina,
    paginas: [
      <>
        <p>
          Catalina Magallanes es jurista, escritora y activista por los derechos humanos, de
          nacionalidad española y argentina. Experta en gestión internacional, centra su obra en
          el movimiento humano, la inmigración, las personas refugiadas y la protección de sus
          derechos. Es presidenta y fundadora de la ONG INTEGRA.
        </p>
        <p>
          Como escritora, desde 2009 escribe sobre movimiento humano, inmigración, refugiados y
          protección de derechos. Con los años pasó de autora a editora de sus propios libros, con
          un conocimiento completo de la cadena editorial.
        </p>
      </>,
      <>
        <p>
          Hoy dirige la edición, gestión, organización, acuerdos y lanzamientos de los libros
          publicados bajo Vagabond Spring &amp; Max Taylor, corporación que cofundó en octubre de
          2026.
        </p>
        <p>
          Desde entonces trabaja para el autor y en la corporación, y ya se han concretado las
          siguientes publicaciones de la saga Vagabond Spring:
        </p>
        <ul className="bio__list">
          <li>
            Vagabond Spring: <em>Fleeing into The Fall</em> (Tomo I)
          </li>
          <li>
            Vagabond Spring: <em>Winter in the Fist of the Lord</em> (Tomo II)
          </li>
          <li>
            Vagabond Spring: <em>Exiled Summer</em> (Tomo III)
          </li>
          <li>
            <em>The Seven Books of plenitud</em> (próxima publicación)
          </li>
        </ul>
      </>,
      <>
        <p>
          Su actividad paralela y filosofía de vida es la ONG INTEGRA (
          <a href="https://www.asointegracion.org" target="_blank" rel="noreferrer">
            www.asointegracion.org
          </a>
          ), que preside y dirige desde 2008, dedicada a la defensa de los derechos de las
          personas inmigrantes y a la educación de niños y niñas excluidos del sistema.
        </p>
        <p>
          Desde hace nueve años, la organización protege a 400 niños de tres escuelas en barrios
          marginados de Goya, Corrientes (Argentina), garantizándoles educación digna, abrigo,
          atención de salud y el cuidado de sus centros escolares.
        </p>
      </>,
    ],
  },
]

/** Páginas de las biografías, numeradas a partir de `primerFolio`. */
export function biografiaPages(primerFolio: number): ReactNode[] {
  const result: ReactNode[] = []
  for (const bio of biografias) {
    // Página de apertura: nombre y foto.
    result.push(
      <article className="saga book-opening" data-indice={`${bio.etiqueta}: ${bio.nombre}`}>
        <header className="saga__header">
          <p className="saga__kicker">{bio.etiqueta}</p>
          <h2 className="saga__title">{bio.nombre}</h2>
        </header>
        <figure className="book-opening__figure">
          <img
            className="book-opening__cover bio__photo"
            src={bio.foto}
            alt={`Retrato de ${bio.nombre}`}
            draggable={false}
          />
        </figure>
        <span className="blank-page__folio">{primerFolio + result.length}</span>
      </article>,
    )
    for (const pagina of bio.paginas) {
      result.push(
        <article className="saga">
          <p className="saga__running">{bio.nombre}</p>
          <div className="saga__body">{pagina}</div>
          <span className="blank-page__folio">{primerFolio + result.length}</span>
        </article>,
      )
    }
  }
  return result
}
