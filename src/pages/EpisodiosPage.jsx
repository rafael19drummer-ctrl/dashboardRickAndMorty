import { useEffect, useState } from 'react'
import EpisodioCard from '../components/cards/EpisodioCard.jsx'
import CampoBusca from '../components/ui/CampoBusca.jsx'
import EstadoCarregamento from '../components/ui/EstadoCarregamento.jsx'
import EstadoErro from '../components/ui/EstadoErro.jsx'
import EstadoVazio from '../components/ui/EstadoVazio.jsx'
import Paginacao from '../components/ui/Paginacao.jsx'
import { buscarRecurso } from '../services/api.js'

export default function EpisodiosPage() {
  const [busca, setBusca] = useState('')
  const [pagina, setPagina] = useState(1)

  const [episodios, setEpisodios] = useState([])
  const [totalPaginas, setTotalPaginas] = useState(1)
  const [carregando, setCarregando] = useState(true)
  const [erro, setErro] = useState(null)
  const [tentativa, setTentativa] = useState(0)

  useEffect(() => {
    let ativo = true
    setCarregando(true)
    setErro(null)

    const termo = busca.trim()
    const ehCodigo = /^S\d{2}E\d{2}$/i.test(termo)
    const params = ehCodigo
      ? { episode: termo.toUpperCase() }
      : { name: busca }

    buscarRecurso('episode', { ...params, page: pagina })
      .then((resposta) => {
        if (!ativo) return
        if (resposta.semResultado) {
          setEpisodios([])
          setTotalPaginas(1)
        } else {
          setEpisodios(resposta.dados.results)
          setTotalPaginas(resposta.dados.info.pages)
        }
        setCarregando(false)
      })
      .catch(() => {
        if (!ativo) return
        setErro('Não foi possível carregar os episódios. Verifique sua conexão com a internet.')
        setCarregando(false)
      })

    return () => {
      ativo = false
    }
  }, [busca, pagina, tentativa])

  return (
    <section>
      <div className="cabecalho-pagina">
        <h2>Episódios</h2>
        <p>Explore os episódios da série usando a API oficial de Rick and Morty.</p>
      </div>

      <div className="painel-filtros">
        <CampoBusca
          rotulo="Buscar episódio"
          valor={busca}
          aoAlterar={(valor) => {
            setBusca(valor)
            setPagina(1)
          }}
          placeholder="Digite o nome ou código (ex.: S01E01)..."
        />
      </div>

      {carregando && <EstadoCarregamento mensagem="Carregando episódios..." />}

      {!carregando && erro && (
        <EstadoErro mensagem={erro} aoTentarNovamente={() => setTentativa((t) => t + 1)} />
      )}

      {!carregando && !erro && episodios.length === 0 && (
        <EstadoVazio
          mensagem="Nenhum episódio encontrado. Tente ajustar a busca."
          aoTentarNovamente={busca !== '' ? () => {
            setBusca('')
            setPagina(1)
          } : null}
          rotuloBotao="Limpar busca"
        />
      )}

      {!carregando && !erro && episodios.length > 0 && (
        <>
          <ul className="grade-cards grade-episodios">
            {episodios.map((e) => (
              <li key={e.id}>
                <EpisodioCard episodio={e} />
              </li>
            ))}
          </ul>
          <Paginacao
            paginaAtual={pagina}
            totalPaginas={totalPaginas}
            aoMudarPagina={(nova) => {
              setPagina(nova)
              window.scrollTo({ top: 0, behavior: 'smooth' })
            }}
          />
        </>
      )}
    </section>
  )
}
