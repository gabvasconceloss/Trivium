import { IconCheck, IconX } from './icons'

export default function Interruptor({ ativo, onChange, rotulo, IconeLigado = IconCheck, IconeDesligado = IconX }) {
  const Icone = ativo ? IconeLigado : IconeDesligado
  return (
    <button type="button" role="switch" aria-checked={ativo} aria-label={rotulo} onClick={onChange} className="group touch-target flex shrink-0 items-center justify-center">
      <span className={`relative block h-7 w-12 rounded-full transition-colors duration-200 ${ativo ? 'bg-primary group-hover:bg-primary-dark' : 'bg-[#8B91A7] group-hover:bg-[#767C93] dark:bg-white/25 dark:group-hover:bg-white/35'}`}>
        <span className={`absolute left-1 top-1 flex h-5 w-5 items-center justify-center rounded-full bg-white shadow-[0_1px_3px_rgba(24,27,46,.35)] transition-all duration-200 ease-out group-active:w-6 ${ativo ? 'translate-x-5 text-primary group-active:translate-x-4' : 'translate-x-0 text-[#6B7280]'}`}>
          <Icone width={12} height={12} strokeWidth={2.75} />
        </span>
      </span>
    </button>
  )
}
