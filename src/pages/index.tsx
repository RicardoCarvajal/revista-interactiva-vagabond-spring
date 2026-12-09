import { isValidElement, type ReactNode } from 'react'
import { BackCover, Cover } from './Cover'
import { Intro } from './Intro'
import { sagaPages } from './Saga'
import { sinopsisPages } from './Sinopsis'
import { biografiaPages } from './Biografias'
import { actividadPages } from './Actividad'

/**
 * Páginas de la revista, en orden de lectura.
 * La primera es la portada y la última la contraportada.
 * Debe haber un número PAR de páginas (cada hoja tiene anverso y reverso).
 * Para dejar una página en blanco con su folio, usa <BlankPage number={n} />.
 */
export const pages: ReactNode[] = [
  <Cover data-indice="Portada" />,
  <Intro data-indice="Introducción" />,
  // Páginas 3 a 9: ¿Qué es la saga?
  ...sagaPages(3),
  // Páginas 10 a 25: sinopsis de los tomos uno y dos (con sus tapas) y el próximo libro
  ...sinopsisPages(10),
  // Páginas 26 a 35: biografías de Max Taylor y Catalina Magallanes
  ...biografiaPages(26),
  // Páginas 36 a 39: actividad de la corporación
  ...actividadPages(36),
  <BackCover />,
]

export interface EntradaIndice {
  titulo: string
  /** Número de página (la portada es la 1). */
  pagina: number
}

/**
 * Índice de la revista: cada página marcada con `data-indice="Título"` abre una sección.
 * Los números salen de la posición en `pages`, así que siguen al contenido si cambia.
 */
export const indice: EntradaIndice[] = pages.flatMap((page, i) => {
  if (!isValidElement<{ 'data-indice'?: string }>(page)) return []
  const titulo = page.props['data-indice']
  return titulo ? [{ titulo, pagina: i + 1 }] : []
})
