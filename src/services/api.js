const BASE = 'https://rickandmortyapi.com/api'

export async function buscarRecurso(caminho, params = {}) {
  const url = new URL(`${BASE}/${caminho}`)
  Object.entries(params).forEach(([chave, valor]) => {
    if (valor !== undefined && valor !== null && valor !== '') {
      url.searchParams.set(chave, valor)
    }
  })

  const resposta = await fetch(url.toString())

  if (resposta.status === 404) {
    return { semResultado: true, dados: null }
  }

  if (!resposta.ok) {
    throw new Error(`Erro na requisição: ${resposta.status}`)
  }

  return { semResultado: false, dados: await resposta.json() }
}
