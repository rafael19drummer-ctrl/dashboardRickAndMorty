function obterPaginasVisiveis(paginaAtual, totalPaginas) {
  const paginas = []
  const inicio = Math.max(1, paginaAtual - 2)
  const fim = Math.min(totalPaginas, inicio + 4)
  for (let i = inicio; i <= fim; i += 1) {
    paginas.push(i)
  }
  return paginas
}

export default function Paginacao({ paginaAtual, totalPaginas, aoMudarPagina }) {
  if (totalPaginas <= 1) return null

  const paginas = obterPaginasVisiveis(paginaAtual, totalPaginas)

  return (
    <nav className="paginacao" aria-label="Paginação de resultados">
      <button
        type="button"
        onClick={() => aoMudarPagina(paginaAtual - 1)}
        disabled={paginaAtual <= 1}
      >
        Anterior
      </button>

      {paginaAtual > 3 && (
        <>
          <button type="button" onClick={() => aoMudarPagina(1)}>1</button>
          {paginaAtual > 4 && <span className="paginacao-ellipsis">…</span>}
        </>
      )}

      {paginas.map((p) => (
        <button
          key={p}
          type="button"
          className={p === paginaAtual ? 'pagina-atual' : ''}
          onClick={() => aoMudarPagina(p)}
          aria-current={p === paginaAtual ? 'page' : undefined}
        >
          {p}
        </button>
      ))}

      {paginaAtual < totalPaginas - 2 && (
        <>
          {paginaAtual < totalPaginas - 3 && <span className="paginacao-ellipsis">…</span>}
          <button type="button" onClick={() => aoMudarPagina(totalPaginas)}>
            {totalPaginas}
          </button>
        </>
      )}

      <button
        type="button"
        onClick={() => aoMudarPagina(paginaAtual + 1)}
        disabled={paginaAtual >= totalPaginas}
      >
        Próxima
      </button>
    </nav>
  )
}
