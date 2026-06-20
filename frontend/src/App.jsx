import { useEffect, useMemo, useState } from 'react'
import './App.css'

const API_URL = 'http://127.0.0.1:8081'

const esportesDestaque = [
  {
    nome: 'Futebol',
    texto: 'Jogos municipais, torneios escolares e equipes de bairro em atividade.',
  },
  {
    nome: 'Vôlei',
    texto: 'Eventos em ginasios, projetos comunitarios e competicoes regionais.',
  },
  {
    nome: 'Tênis de mesa',
    texto: 'Competic ao, graduacoes, encontros e atletas locais em evidencia.',
  },
]

const campeonatos = [
  {
    nome: 'Jogos Comunitarios de Lages',
    status: 'Calendario municipal',
    descricao: 'Eventos por bairros, modalidades coletivas e participacao popular.',
  },
  {
    nome: 'Circuito Escolar',
    status: 'Base esportiva',
    descricao: 'Agenda para escolas, atletas jovens e familias acompanharem resultados.',
  },
  {
    nome: 'Copa Aberta de Modalidades',
    status: 'Descoberta',
    descricao: 'Espaco para esportes com menor divulgacao aparecerem para a cidade.',
  },
]

function formatDateTime(value) {
  if (!value) return 'Data a confirmar'

  return new Intl.DateTimeFormat('pt-BR', {
    day: '2-digit',
    month: 'short',
    hour: '2-digit',
    minute: '2-digit',
  }).format(new Date(value))
}

function App() {
  const [eventos, setEventos] = useState([])
  const [eventosHoje, setEventosHoje] = useState([])
  const [locais, setLocais] = useState([])
  const [modalidades, setModalidades] = useState([])
  const [status, setStatus] = useState('Carregando agenda municipal...')

  const proximosEventos = useMemo(
    () =>
      [...eventos]
        .sort((a, b) => new Date(a.dataHora || 0) - new Date(b.dataHora || 0))
        .slice(0, 6),
    [eventos],
  )

  async function request(path) {
    const response = await fetch(`${API_URL}${path}`)

    if (!response.ok) {
      throw new Error(`Erro ${response.status} em ${path}`)
    }

    return response.json()
  }

  async function loadData() {
    try {
      const [eventosData, eventosHojeData, locaisData, modalidadesData] =
        await Promise.all([
          request('/eventos'),
          request('/eventos/hoje'),
          request('/locais'),
          request('/modalidades'),
        ])

      setEventos(eventosData)
      setEventosHoje(eventosHojeData)
      setLocais(locaisData)
      setModalidades(modalidadesData)
      setStatus('Agenda publica atualizada.')
    } catch (error) {
      setStatus('Agenda demonstrativa. Backend indisponivel no momento.')
    }
  }

  useEffect(() => {
    loadData()
  }, [])

  return (
    <main className="page-shell">
      <header className="site-header">
        <a href="#inicio" className="brand">
          Arena Lages
        </a>
        <nav aria-label="Navegacao principal">
          <a href="#eventos">Eventos</a>
          <a href="#esportes">Esportes</a>
          <a href="#campeonatos">Campeonatos</a>
          <a href="#locais">Locais</a>
        </nav>
      </header>

      <section className="hero" id="inicio">
        <div className="hero-copy">
          <p className="eyebrow">Esporte municipal conectado</p>
          <h1>Descubra o que acontece no esporte de Lages.</h1>
          <p>
            Um portal publico para torcedores acompanharem eventos,
            campeonatos, modalidades, locais e oportunidades de participar da
            vida esportiva da cidade.
          </p>
          <div className="hero-actions">
            <a href="#eventos">Ver agenda</a>
            <a href="#esportes" className="secondary-link">
              Explorar esportes
            </a>
          </div>
        </div>

        <div className="hero-card" aria-label="Resumo da plataforma">
          <span>{status}</span>
          <strong>{eventosHoje.length}</strong>
          <p>eventos acontecendo hoje</p>
        </div>
      </section>

      <section className="stats-grid" aria-label="Resumo">
        <article>
          <strong>{eventos.length}</strong>
          <span>Eventos no radar</span>
        </article>
        <article>
          <strong>{modalidades.length || esportesDestaque.length}</strong>
          <span>Modalidades acompanhadas</span>
        </article>
        <article>
          <strong>{locais.length}</strong>
          <span>Locais esportivos</span>
        </article>
      </section>

      <section className="section-block" id="eventos">
        <div className="section-heading">
          <p className="eyebrow">Agenda publica</p>
          <h2>Proximos eventos</h2>
          <p>
            Jogos, torneios, encontros e atividades esportivas reunidos para o
            cidadao nao depender de varios canais espalhados.
          </p>
        </div>

        <div className="event-grid">
          {proximosEventos.length === 0 ? (
            <article className="empty-card">
              <strong>Nenhum evento publicado ainda</strong>
              <span>
                Quando organizacoes enviarem informacoes, a agenda aparece aqui
                para a populacao acompanhar.
              </span>
            </article>
          ) : (
            proximosEventos.map((evento) => (
              <article className="event-card" key={evento.id}>
                <time>{formatDateTime(evento.dataHora)}</time>
                <h3>{evento.titulo}</h3>
                <p>{evento.descricao || 'Informacoes em atualizacao.'}</p>
                <div className="tag-row">
                  <span>{evento.modalidade?.nome || 'Modalidade aberta'}</span>
                  <span>{evento.local?.nome || 'Local a confirmar'}</span>
                </div>
              </article>
            ))
          )}
        </div>
      </section>

      <section className="section-block" id="esportes">
        <div className="section-heading">
          <p className="eyebrow">Descoberta</p>
          <h2>Esportes para acompanhar</h2>
          <p>
            O objetivo e dar visibilidade para todas as modalidades, nao apenas
            para os esportes que ja aparecem mais nas redes sociais.
          </p>
        </div>

        <div className="sport-grid">
          {(modalidades.length > 0
            ? modalidades.map((modalidade) => ({
                nome: modalidade.nome,
                texto: modalidade.descricao || 'Modalidade ativa em Lages.',
              }))
            : esportesDestaque
          ).map((esporte) => (
            <article className="sport-card" key={esporte.nome}>
              <span>{esporte.nome.slice(0, 2).toUpperCase()}</span>
              <h3>{esporte.nome}</h3>
              <p>{esporte.texto}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section-block" id="campeonatos">
        <div className="section-heading">
          <p className="eyebrow">Campeonatos</p>
          <h2>Competicoes e circuitos</h2>
          <p>
            Uma vitrine para campeonatos municipais, escolares, comunitarios e
            regionais, com espaco para resultados, cobertura e avisos.
          </p>
        </div>

        <div className="championship-list">
          {campeonatos.map((campeonato) => (
            <article key={campeonato.nome}>
              <div>
                <span>{campeonato.status}</span>
                <h3>{campeonato.nome}</h3>
              </div>
              <p>{campeonato.descricao}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section-block" id="locais">
        <div className="section-heading">
          <p className="eyebrow">Onde assistir</p>
          <h2>Locais esportivos</h2>
          <p>
            Informacoes de ginasios, campos, pistas e espacos publicos para o
            torcedor saber onde ir e como participar.
          </p>
        </div>

        <div className="place-grid">
          {locais.length === 0 ? (
            <article className="empty-card">
              <strong>Locais em atualizacao</strong>
              <span>
                A pagina pode exibir endereco, acessibilidade, transporte e
                orientacoes de chegada.
              </span>
            </article>
          ) : (
            locais.map((local) => (
              <article key={local.id}>
                <h3>{local.nome}</h3>
                <p>{local.endereco || 'Endereco em atualizacao.'}</p>
                <span>Capacidade: {local.capacidade || 'nao informada'}</span>
              </article>
            ))
          )}
        </div>
      </section>

      <section className="difference-panel">
        <p className="eyebrow">Diferencial da proposta</p>
        <h2>Um canal publico, nao um sistema administrativo.</h2>
        <p>
          Sistemas de gestao ajudam entidades a organizar campeonatos por
          dentro. O Arena Lages existe para a populacao descobrir, acompanhar e
          participar do esporte municipal por fora: como torcedor, atleta,
          familia, clube ou comunidade.
        </p>
      </section>
    </main>
  )
}

export default App
