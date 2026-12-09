interface BlankPageProps {
  number: number
}

/** Página en blanco provisional: solo muestra el folio. */
export function BlankPage({ number }: BlankPageProps) {
  return (
    <div className="blank-page">
      <span className="blank-page__folio">{number}</span>
    </div>
  )
}
