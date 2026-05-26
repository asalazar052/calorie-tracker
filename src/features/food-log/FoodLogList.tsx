import MacroPill from '../../components/nutrition/MacroPill'
import { formatTimeLabel } from '../../utils/date'
import type { FoodEntry } from '../../types/nutrition'

interface FoodLogListProps {
  entries: FoodEntry[]
  onDelete: (id: string) => void
}

const FoodLogList = ({ entries, onDelete }: FoodLogListProps) => {
  if (entries.length === 0) {
    return (
      <section className="rounded-3xl border border-dashed border-slate-800/80 bg-slate-900/40 p-5 text-center">
        <p className="text-sm text-slate-400">No entries yet today.</p>
      </section>
    )
  }

  return (
    <section className="grid gap-3">
      {entries.map((entry) => (
        <article
          key={entry.id}
          className="rounded-3xl border border-slate-800/80 bg-slate-900/70 p-4"
        >
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-base font-semibold text-white">
                {entry.foodName}
              </p>
              <p className="text-xs uppercase tracking-[0.2em] text-emerald-300/80">
                {entry.mealType}
              </p>
            </div>
            <button
              type="button"
              onClick={() => onDelete(entry.id)}
              className="rounded-full border border-rose-400/40 px-3 py-1 text-xs font-semibold text-rose-200 transition hover:border-rose-300"
            >
              Delete
            </button>
          </div>

          <div className="mt-3 grid grid-cols-2 gap-3 text-sm text-slate-300">
            <div className="rounded-2xl border border-slate-800/80 bg-slate-950/60 p-3">
              <p className="text-xs uppercase tracking-[0.16em] text-slate-400">
                Calories
              </p>
              <p className="text-lg font-semibold text-white">{entry.calories}</p>
            </div>
            <div className="rounded-2xl border border-slate-800/80 bg-slate-950/60 p-3">
              <p className="text-xs uppercase tracking-[0.16em] text-slate-400">
                Protein
              </p>
              <p className="text-lg font-semibold text-white">
                {entry.protein}g
              </p>
            </div>
          </div>

          <div className="mt-3 flex flex-wrap items-center gap-2 text-xs text-slate-400">
            <MacroPill
              label="Qty"
              value={`${entry.quantity} ${entry.unit}`}
            />
            <MacroPill label="Time" value={formatTimeLabel(entry.loggedAt)} />
            {entry.carbs !== undefined ? (
              <MacroPill label="Carbs" value={`${entry.carbs}g`} />
            ) : null}
            {entry.fat !== undefined ? (
              <MacroPill label="Fat" value={`${entry.fat}g`} />
            ) : null}
          </div>
        </article>
      ))}
    </section>
  )
}

export default FoodLogList
