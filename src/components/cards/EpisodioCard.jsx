export default function EpisodioCard({ episodio }) {
  const [temporada, episodioNum] = episodio.episode.match(/S(\d+)E(\d+)/i).slice(1)

  return (
    <article className="card episodio-card">
      <div className="episodio-topo">
        <span className="episodio-codigo">{episodio.episode}</span>
        <span className="episodio-data">{new Date(episodio.air_date).toLocaleDateString('pt-BR')}</span>
      </div>
      <h3 className="card-titulo">{episodio.name}</h3>
      <ul className="lista-info">
        <li>
          <span>Temporada</span>
          {temporada.replace(/^0/, '')}
        </li>
        <li>
          <span>Episódio</span>
          {episodioNum.replace(/^0/, '')}
        </li>
        <li>
          <span>Data de exibição</span>
          {new Date(episodio.air_date).toLocaleDateString('pt-BR', { year: 'numeric', month: 'long', day: 'numeric' })}
        </li>
        <li>
          <span>Personagens no episódio</span>
          {episodio.characters.length}
        </li>
      </ul>
    </article>
  )
}
