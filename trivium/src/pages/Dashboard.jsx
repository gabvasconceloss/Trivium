import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import AppLayout from '../components/AppLayout'
import BannerHeader from '../components/BannerHeader'
import IconeCatalogo from '../components/IconeCatalogo'
import StatCard from '../components/StatCard'
import { IconBookOpen, IconFile, IconFlame, IconGamepad, IconTrending } from '../components/icons'
import { useAuth } from '../context/AuthContext'
import { useCadernos } from '../hooks/useCadernos'
import { useRanking } from '../hooks/useRanking'
import { supabase } from '../lib/supabaseClient'
import { primeiroNome, calcularNivelLocal } from '../lib/utils'

function calcularProgressoChecklist(blocos = []) {
  let total = 0, concluidos = 0
  blocos.forEach((b) => {
    if (b.tipo === 'checklist' && Array.isArray(b.conteudo)) {
      total += b.conteudo.length
      concluidos += b.conteudo.filter((i) => i.concluido).length
    }
  })
  return { total, concluidos }
}

export default function Dashboard() {
  const { aluno } = useAuth()
  const navigate = useNavigate()
  const [continuar, setContinuar] = useState(undefined)
  const { cadernos } = useCadernos(aluno?.id)
  const { ranking, carregando: carregandoRanking } = useRanking(aluno?.id, 'semanal')

  useEffect(() => {
    if (!aluno?.id) return
    let ativo = true
    async function carregar() {
      const { data } = await supabase
        .from('topicos')
        .select('id, titulo, blocos, materia_id, updated_at, materias!inner ( id, nome, cor_tema, aluno_id )')
        .eq('materias.aluno_id', aluno.id)
        .eq('status_concluido', false)
        .order('updated_at', { ascending: false })
        .limit(1)
        .maybeSingle()
      if (ativo) setContinuar(data || null)
    }
    carregar()
    return () => { ativo = false }
  }, [aluno?.id])

  if (!aluno) return null

  const progresso = continuar ? calcularProgressoChecklist(continuar.blocos) : null
  const pct = progresso && progresso.total > 0 ? Math.round((progresso.concluidos / progresso.total) * 100) : null
  const { nivel, xpAtual, xpNecessario } = calcularNivelLocal(aluno.xp)
  const nivelOficial = aluno.nivel ?? nivel
  const pctNivel = Math.min(100, Math.round((xpAtual / xpNecessario) * 100))

  return (
    <AppLayout>
      <BannerHeader
        titulo={`E aí, ${primeiroNome(aluno.nome)}!`}
        subtitulo={`Faltam ${xpNecessario - xpAtual} XP para o Lvl ${nivelOficial + 1}. Bora fechar a missão de hoje?`}
        icone={<IconGamepad />}
      />

      <div className="grid grid-cols-1 lg:grid-cols-[1fr_300px] gap-4">
        <div className="flex flex-col gap-4">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <StatCard icone={<IconFile />} tom="primary" label="Tópicos Criados" valor={aluno.topicos_criados} />
            <StatCard icone={<IconFlame />} tom="streak" label="Sequência" valor={`${aluno.sequencia_dias} ${aluno.sequencia_dias === 1 ? 'dia' : 'dias'}`} />
            <StatCard icone={<IconTrending />} tom="accent" label="Média Geral" valor={Number(aluno.media_geral) > 0 ? Number(aluno.media_geral).toFixed(1).replace('.', ',') : '—'} />
          </div>

          <div className="rounded-2xl bg-surface dark:bg-[#1B1E36] shadow-card p-5">
            <h2 className="font-display font-semibold text-ink dark:text-white mb-4">Continuar Estudando</h2>
            {continuar === undefined && <div className="h-20 rounded-xl bg-black/5 animate-pulse" />}
            {continuar === null && <p className="text-sm text-ink-soft">Você ainda não tem tópicos em andamento. Crie um caderno e comece a estudar!</p>}
            {continuar && (
              <div className="rounded-xl bg-canvas dark:bg-white/5 p-4 flex items-center gap-4">
                <div className="w-11 h-11 rounded-xl flex items-center justify-center shrink-0" style={{ backgroundColor: `${continuar.materias.cor_tema}22`, color: continuar.materias.cor_tema }}><IconBookOpen width={22} height={22} /></div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-semibold uppercase tracking-wide" style={{ color: continuar.materias.cor_tema }}>{continuar.materias.nome}</p>
                  <p className="font-display font-semibold text-ink dark:text-white truncate">{continuar.titulo}</p>
                  {pct !== null ? (
                    <>
                      <div className="h-2 rounded-full bg-black/10 dark:bg-white/10 overflow-hidden mt-2"><div className="h-full bg-accent rounded-full" style={{ width: `${pct}%` }} /></div>
                      <p className="text-xs text-ink-soft mt-1">{pct}% concluído · Faltam {progresso.total - progresso.concluidos} itens</p>
                    </>
                  ) : <p className="text-xs text-ink-soft mt-1">Continue de onde parou</p>}
                </div>
                <button onClick={() => navigate(`/caderno/${continuar.materia_id}/topico/${continuar.id}`)}
                  className="shrink-0 h-9 px-4 rounded-xl bg-primary-light text-primary font-semibold text-sm touch-target hover:bg-primary hover:text-white transition-colors">Retomar</button>
              </div>
            )}
          </div>

          <div>
            <div className="flex items-center justify-between mb-3">
              <h2 className="font-display font-semibold text-ink dark:text-white">Sua biblioteca</h2>
              <button onClick={() => navigate('/cadernos')} className="text-xs text-primary font-medium">Ver todos</button>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {cadernos.slice(0, 4).map((c) => (
                <button key={c.id} onClick={() => navigate(`/caderno/${c.id}`)}
                  className="rounded-xl overflow-hidden bg-surface dark:bg-[#1B1E36] shadow-card touch-target text-left">
                  <div className="h-16 flex items-center justify-center" style={{ backgroundColor: `${c.cor_tema}22`, color: c.cor_tema }}><IconeCatalogo valor={c.icone} width={30} height={30} strokeWidth={1.6} /></div>
                  <div className="p-2.5">
                    <p className="text-sm font-semibold text-ink dark:text-white truncate">{c.nome}</p>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-4">
          <div className="rounded-2xl bg-surface dark:bg-[#1B1E36] shadow-card p-5">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-11 h-11 rounded-full bg-primary-light flex items-center justify-center text-primary font-bold">{aluno.nome?.[0]?.toUpperCase()}</div>
              <div>
                <p className="font-display font-semibold text-ink dark:text-white">{aluno.nome}</p>
                <p className="text-xs text-ink-soft">LVL {nivelOficial} · Explorador</p>
              </div>
            </div>
            <div className="h-2 rounded-full bg-black/10 dark:bg-white/10 overflow-hidden"><div className="h-full bg-primary rounded-full" style={{ width: `${pctNivel}%` }} /></div>
            <p className="text-xs text-ink-soft mt-1">{xpAtual}/{xpNecessario} XP</p>
          </div>

          <div className="rounded-2xl bg-surface dark:bg-[#1B1E36] shadow-card p-5">
            <h2 className="font-display font-semibold text-ink dark:text-white mb-3">Ranking semanal <span className="text-xs text-ink-soft font-normal">· turma</span></h2>
            {carregandoRanking && <div className="h-24 rounded-xl bg-black/5 animate-pulse" />}
            {!carregandoRanking && ranking.length === 0 && <p className="text-sm text-ink-soft">Sem XP registrado essa semana ainda.</p>}
            <div className="flex flex-col gap-1">
              {ranking.slice(0, 5).map((r, i) => (
                <div key={r.aluno_id} className={`flex items-center gap-3 px-2 py-2 rounded-xl text-sm ${r.eh_voce ? 'bg-primary-light' : ''}`}>
                  <span className="w-5 text-center font-semibold text-ink-soft">{i + 1}</span>
                  <span className="flex-1 font-medium text-ink dark:text-white truncate">{r.eh_voce ? 'Você' : r.nome}</span>
                  <span className="text-ink-soft text-xs shrink-0">{r.xp_semana} XP</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </AppLayout>
  )
}
