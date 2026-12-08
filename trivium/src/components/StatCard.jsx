import IconeDestaque from './IconeDestaque'

export default function StatCard({ icone, tom, label, valor }) {
  return (
    <div className="rounded-2xl bg-surface dark:bg-[#1B1E36] shadow-card p-5 flex flex-col gap-3">
      <div className="flex items-center gap-2">
        <IconeDestaque tom={tom}>{icone}</IconeDestaque>
        <p className="text-xs font-semibold uppercase tracking-wide text-ink-soft">{label}</p>
      </div>
      <p className="text-2xl md:text-3xl font-display font-bold text-ink dark:text-white">{valor}</p>
    </div>
  )
}
