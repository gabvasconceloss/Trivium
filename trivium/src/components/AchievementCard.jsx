import IconeCatalogo from './IconeCatalogo'
import IconeDestaque from './IconeDestaque'
import { IconCheck, IconLock } from './icons'

const TONS = ['streak', 'ai', 'primary', 'accent']

function tomIcone(chave) {
  let hash = 0
  for (let i = 0; i < chave.length; i++) hash = chave.charCodeAt(i) + ((hash << 5) - hash)
  return TONS[Math.abs(hash) % TONS.length]
}

function formatarMeta(conquista) {
  const meta = Number(conquista.meta)
  if (conquista.tipo === 'media_geral') return meta.toFixed(1).replace('.', ',')
  return Math.round(meta)
}
function formatarProgresso(conquista) {
  const progresso = Number(conquista.progresso)
  if (conquista.tipo === 'media_geral') return progresso.toFixed(1).replace('.', ',')
  return Math.round(progresso)
}

export function ConquistaCardDesbloqueada({ conquista }) {
  return (
    <div className="rounded-2xl bg-surface dark:bg-[#1B1E36] shadow-card p-4 flex flex-col gap-2">
      <div className="flex items-center gap-3">
        <IconeDestaque tom={tomIcone(conquista.chave)}><IconeCatalogo valor={conquista.icone} /></IconeDestaque>
        <div className="min-w-0">
          <p className="font-display font-semibold text-ink dark:text-white truncate">{conquista.titulo}</p>
          <p className="text-xs text-ink-soft truncate">{conquista.descricao}</p>
        </div>
      </div>
      <span className="self-start inline-flex items-center gap-1 text-xs font-medium text-accent-dark bg-accent-light px-2.5 py-1 rounded-full"><IconCheck width={13} height={13} strokeWidth={2.5} /> Conquistada</span>
    </div>
  )
}

export function ConquistaCardProgresso({ conquista }) {
  const pct = Math.min(100, Math.round((Number(conquista.progresso) / Number(conquista.meta)) * 100))
  return (
    <div className="rounded-2xl bg-surface dark:bg-[#1B1E36] shadow-card p-4 flex flex-col gap-2">
      <div className="flex items-center gap-3">
        <IconeDestaque tom="neutro"><IconLock /></IconeDestaque>
        <div className="min-w-0">
          <p className="font-display font-semibold text-ink dark:text-white truncate">{conquista.titulo}</p>
          <p className="text-xs text-ink-soft truncate">{conquista.descricao}</p>
        </div>
      </div>
      <div className="h-2 rounded-full bg-black/5 dark:bg-white/10 overflow-hidden">
        <div className="h-full bg-primary rounded-full transition-all" style={{ width: `${pct}%` }} />
      </div>
      <p className="text-xs text-ink-soft self-end">{formatarProgresso(conquista)}/{formatarMeta(conquista)}</p>
    </div>
  )
}
