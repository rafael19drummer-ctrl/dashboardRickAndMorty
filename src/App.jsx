import { useState } from 'react'
import PersonagensPage from './pages/PersonagensPage.jsx'
import EpisodiosPage from './pages/EpisodiosPage.jsx'
import './App.css'

function App() {
  const [pagina, setPagina] = useState('personagens')

  return (
    <div className="app">
      <header className="topbar">
        <div className="topbar-inner">
          <div className="brand">
            <span className="brand-portal" aria-hidden="true" />
            <div className="brand-text">
              <h1>Rick and Morty</h1>
              <span>Dashboard</span>
            </div>
          </div>
          <nav className="nav" aria-label="Navegação principal">
            <button
              type="button"
              className={`nav-link${pagina === 'personagens' ? ' active' : ''}`}
              onClick={() => setPagina('personagens')}
            >
              Personagens
            </button>
            <button
              type="button"
              className={`nav-link${pagina === 'episodios' ? ' active' : ''}`}
              onClick={() => setPagina('episodios')}
            >
              Episódios
            </button>
          </nav>
        </div>
      </header>

      <main className="conteudo">
        {pagina === 'personagens' ? <PersonagensPage /> : <EpisodiosPage />}
      </main>

      <footer className="rodape">
        <p>
          Dados fornecidos pela{' '}
          <a href="https://rickandmortyapi.com/" target="_blank" rel="noreferrer">
            Rick and Morty API
          </a>{' '}
          — Projeto acadêmico.
        </p>
      </footer>
    </div>
  )
}

export default App
