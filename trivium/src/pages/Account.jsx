import { useNavigate } from 'react-router-dom'
import AppLayout from '../components/AppLayout'
import BannerHeader from '../components/BannerHeader'
import { useAuth } from '../context/AuthContext'
import IconeDestaque from '../components/IconeDestaque'
import Interruptor from '../components/Interruptor'
import { IconBell, IconGraduation, IconLogout, IconMoon, IconSun, IconUserCircle, IconUsers } from '../components/icons'

function LinhaPreferencia({ tom, icone, titulo, descricao, children }) {
  return (
    <div className="flex items-center justify-between gap-4 py-3 border-b border-border dark:border-white/10 last:border-b-0">
      <div className="flex items-center gap-3 min-w-0">
        <IconeDestaque tom={tom}>{icone}</IconeDestaque>
        <div className="min-w-0"><p className="text-sm font-medium text-ink dark:text-white">{titulo}</p><p className="text-xs text-ink-soft dark:text-white/60">{descricao}</p></div>
      </div>
      {children}
    </div>
  )
}

export default function Account() {
  const { aluno, turma, sair, atualizarPerfil } = useAuth()
  const navigate = useNavigate()
  const prefs = aluno?.preferencias || {}

  async function handleTogglePref(chave) { await atualizarPerfil({ preferencias: { ...prefs, [chave]: !prefs[chave] } }) }
  async function handleSair() { await sair(); navigate('/login') }

  if (!aluno) return null

  return (
    <AppLayout>
      <BannerHeader titulo="Minha Conta" subtitulo="Gerencie suas preferências e informações pessoais." icone={<IconUserCircle />} />

      <div className="grid md:grid-cols-2 gap-4">
        <div className="rounded-2xl bg-surface dark:bg-[#1B1E36] shadow-card p-6 flex flex-col items-center text-center">
          <div className="w-20 h-20 rounded-full bg-primary-light flex items-center justify-center text-primary font-display font-bold text-2xl mb-3">
            {aluno.nome?.[0]?.toUpperCase()}
          </div>
          <p className="font-display font-bold text-lg text-ink dark:text-white mb-1">{aluno.nome}</p>
          <span className="inline-flex items-center gap-1.5 text-xs font-medium bg-primary-light text-primary px-2.5 py-1 rounded-full mb-4"><IconGraduation width={15} height={15} /> Turma: {turma?.nome || '—'}</span>

          <div className="w-full text-left border-t border-border dark:border-white/10 pt-4 mt-1 space-y-3">
            <div><p className="text-[11px] uppercase tracking-wide text-ink-soft font-semibold">Escola</p><p className="text-sm text-ink dark:text-white">{turma?.escola || 'Não informada'}</p></div>
            <div><p className="text-[11px] uppercase tracking-wide text-ink-soft font-semibold">E-mail</p><p className="text-sm text-ink dark:text-white">{aluno.email}</p></div>
          </div>
        </div>

        <div className="rounded-2xl bg-surface dark:bg-[#1B1E36] shadow-card p-6">
          <h2 className="font-display font-semibold text-ink dark:text-white mb-4">Preferências do Sistema</h2>

          <div>
            <LinhaPreferencia tom="primary" icone={prefs.modo_escuro ? <IconMoon /> : <IconSun />} titulo="Aparência" descricao={prefs.modo_escuro ? 'Modo Escuro' : 'Modo Claro'}>
              <Interruptor rotulo="Modo escuro" ativo={Boolean(prefs.modo_escuro)} onChange={() => handleTogglePref('modo_escuro')} IconeLigado={IconMoon} IconeDesligado={IconSun} />
            </LinhaPreferencia>
            <LinhaPreferencia tom="ai" icone={<IconBell />} titulo="Notificações de Aulas da IA" descricao="Receba alertas de novas curadorias">
              <Interruptor rotulo="Notificações de Aulas da IA" ativo={Boolean(prefs.notificacoes_ia)} onChange={() => handleTogglePref('notificacoes_ia')} />
            </LinhaPreferencia>
            <LinhaPreferencia tom="accent" icone={<IconUsers />} titulo="Compartilhamento com a Turma" descricao="Aparecer no ranking da turma">
              <Interruptor rotulo="Compartilhamento com a Turma" ativo={Boolean(prefs.compartilhar_turma)} onChange={() => handleTogglePref('compartilhar_turma')} />
            </LinhaPreferencia>
          </div>

          <button onClick={handleSair} className="mt-5 flex items-center gap-2 text-sm font-medium text-danger hover:bg-danger/10 rounded-xl px-3 py-2 touch-target">
            <IconLogout width={16} height={16} /> Encerrar Sessão
          </button>
        </div>
      </div>
    </AppLayout>
  )
}
