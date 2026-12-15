import { useEffect, useMemo, useState } from 'react'
import PersonagemCard from '../components/cards/PersonagemCard.jsx'
import CampoBusca from '../components/ui/CampoBusca.jsx'
import SeletorFiltro from '../components/ui/SeletorFiltro.jsx'
import EstadoCarregamento from '../components/ui/EstadoCarregamento.jsx'
import EstadoErro from '../components/ui/EstadoErro.jsx'
import EstadoVazio from '../components/ui/EstadoVazio.jsx'
import Paginacao from '../components/ui/Paginacao.jsx'
import { buscarRecurso } from '../services/api.js'
import {
  OPCOES_ESPECIE,
  OPCOES_GENERO,
  OPCOES_STATUS,
  traduzirEspecie,
  traduzirGenero,
  traduzirValorParaParametro,
} from '../services/traducoes.js'

export default function PersonagensPage() {
  const [busca, setBusca] = useState('')
  const [status, setStatus] = useState('')
  const [especie, setEspecie] = useState('')
  const [genero, setGenero] = useState('')
  const [pagina, setPagina] = useState(1)

  const [personagens, setPersonagens] = useState([])
  const [totalPaginas, setTotalPaginas] = useState(1)
  const [carregando, setCarregando] = useState(true)
  const [erro, setErro] = useState(null)
  const [tentativa, setTentativa] = useState(0)

  const filtros = useMemo(
    () => ({
      name: busca,
      status: traduzirValorParaParametro(status, 'status'),
      species: traduzirValorParaParametro(especie, 'especie'),
      gender: traduzirValorParaParametro(genero, 'genero'),
    }),
    [busca, status, especie, genero],
  )

  useEffect(() => {
    let ativo = true
    setCarregando(true)
    setErro(null)

    buscarRecurso('character', { ...filtros, page: pagina })
      .then((resposta) => {
        if (!ativo) return
        if (resposta.semResultado) {
          setPersonagens([])
          setTotalPaginas(1)
        } else {
          setPersonagens(resposta.dados.results)
          setTotalPaginas(resposta.dados.info.pages)
        }
        setCarregando(false)
      })
      .catch(() => {
        if (!ativo) return
        setErro('Não foi possível carregar os personagens. Verifique sua conexão com a internet.')
        setCarregando(false)
      })

    return () => {
      ativo = false
    }
  }, [filtros, pagina, tentativa])

  function reiniciarPagina() {
    setPagina(1)
  }

  const filtrosAtivos = busca !== '' || status !== '' || especie !== '' || genero !== ''

  return (
    <section>
      <div className="cabecalho-pagina">
        <h2>Personagens</h2>
        <p>Explore os personagens do universo de Rick and Morty usando a API oficial.</p>
      </div>

      <div className="painel-filtros">
        <CampoBusca
          rotulo="Buscar personagem"
          valor={busca}
          aoAlterar={(valor) => {
            setBusca(valor)
            reiniciarPagina()
          }}
          placeholder="Digite o nome do personagem..."
        />
        <SeletorFiltro
          rotulo="Status"
          valor={status}
          aoAlterar={(valor) => {
            setStatus(valor)
            reiniciarPagina()
          }}
          opcoes={OPCOES_STATUS}
          placeholderTodos="Todos os status"
        />
        <SeletorFiltro
          rotulo="Espécie"
          valor={especie}
          aoAlterar={(valor) => {
            setEspecie(valor)
            reiniciarPagina()
          }}
          opcoes={OPCOES_ESPECIE.map(traduzirEspecie)}
          placeholderTodos="Todas as espécies"
        />
        <SeletorFiltro
          rotulo="Gênero"
          valor={genero}
          aoAlterar={(valor) => {
            setGenero(valor)
            reiniciarPagina()
          }}
          opcoes={OPCOES_GENERO.map(traduzirGenero)}
          placeholderTodos="Todos os gêneros"
        />
        {filtrosAtivos && (
          <button
            type="button"
            className="botao-limpar"
            onClick={() => {
              setBusca('')
              setStatus('')
              setEspecie('')
              setGenero('')
              reiniciarPagina()
            }}
          >
            Limpar filtros
          </button>
        )}
      </div>

      {carregando && <EstadoCarregamento mensagem="Carregando personagens..." />}

      {!carregando && erro && (
        <EstadoErro mensagem={erro} aoTentarNovamente={() => setTentativa((t) => t + 1)} />
      )}

      {!carregando && !erro && personagens.length === 0 && (
        <EstadoVazio
          mensagem="Nenhum personagem encontrado. Tente ajustar a busca ou os filtros."
          aoTentarNovamente={filtrosAtivos ? () => {
            setBusca('')
            setStatus('')
            setEspecie('')
            setGenero('')
            reiniciarPagina()
          } : null}
          rotuloBotao="Limpar filtros"
        />
      )}

      {!carregando && !erro && personagens.length > 0 && (
        <>
          <ul className="grade-cards">
            {personagens.map((p) => (
              <li key={p.id}>
                <PersonagemCard personagem={p} />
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
