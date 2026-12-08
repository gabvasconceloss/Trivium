import { IconCheck } from './icons'

export default function Marcador({ ativo, onClick, rotulo, quadrado = false }) {
  return (
    <button type="button" role="checkbox" aria-checked={Boolean(ativo)} aria-label={rotulo} onClick={onClick} className="group/marcador touch-target flex shrink-0 items-center justify-center">
      <span className={`flex items-center justify-center border-2 transition-colors ${quadrado ? 'h-5 w-5 rounded-md' : 'h-6 w-6 rounded-full'} ${ativo ? 'border-accent-dark bg-accent-dark text-white' : 'border-ink-soft/50 text-transparent group-hover/marcador:border-accent-dark dark:border-white/40'}`}>
        <IconCheck width={quadrado ? 12 : 14} height={quadrado ? 12 : 14} strokeWidth={3} />
      </span>
    </button>
  )
}
