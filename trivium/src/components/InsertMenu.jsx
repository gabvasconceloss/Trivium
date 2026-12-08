import { useEffect, useRef } from 'react'
import { IconCard, IconChecklist, IconHeading, IconImage, IconList, IconText } from './icons'

const OPCOES = [
  { tipo: 'texto', label: 'Texto', Icone: IconText },
  { tipo: 'subtitulo', label: 'Subtítulo', Icone: IconHeading },
  { tipo: 'lista', label: 'Lista', Icone: IconList },
  { tipo: 'checklist', label: 'Checklist', Icone: IconChecklist },
  { tipo: 'imagem', label: 'Imagem', Icone: IconImage },
  { tipo: 'cartao', label: 'Cartão', Icone: IconCard }
]
export default function InsertMenu({ onEscolher, onFechar }) {
  const ref = useRef(null)
  useEffect(() => {
    function onDown(e) { if (ref.current && !ref.current.contains(e.target)) onFechar() }
    document.addEventListener('mousedown', onDown)
    return () => document.removeEventListener('mousedown', onDown)
  }, [onFechar])
  return (
    <div ref={ref} className="absolute z-20 mt-1 w-48 rounded-xl bg-surface dark:bg-[#20233F] shadow-card border border-border dark:border-white/10 py-2">
      <p className="px-3 pb-1.5 text-[11px] font-semibold uppercase tracking-wide text-ink-soft">Inserir</p>
      {OPCOES.map((op) => (
        <button key={op.tipo} onClick={() => onEscolher(op.tipo)} className="w-full flex items-center gap-2.5 px-3 py-2 text-sm text-ink dark:text-white hover:bg-primary-light hover:text-primary touch-target">
          <op.Icone width={17} height={17} className="shrink-0" />
          {op.label}
        </button>
      ))}
    </div>
  )
}
