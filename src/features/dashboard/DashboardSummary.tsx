import { useEffect, useState } from 'react'
import { formatDateLabel } from '../../utils/date'
import type { DailyNutritionSummary, UserGoals } from '../../types/nutrition'

interface DashboardSummaryProps {
  summary: DailyNutritionSummary | null
  goals: UserGoals | null
  isLoading: boolean
  dateKey: string
}

const getProgress = (value: number, goal?: number): number => {
  if (!goal || goal <= 0) {
    return 0
  }

  return Math.min(100, Math.round((value / goal) * 100))
}

const DashboardSummary = ({
  summary,
  goals,
  isLoading,
  dateKey,
}: DashboardSummaryProps) => {
  const calories = summary?.calories ?? 0
  const protein = summary?.protein ?? 0
  const entryCount = summary?.entryCount ?? 0
  const [displayEntryCount, setDisplayEntryCount] = useState(entryCount)

  const calorieGoal = goals?.calories
  const proteinGoal = goals?.protein

  useEffect(() => {
    if (!isLoading) {
      setDisplayEntryCount(entryCount)
    }
  }, [entryCount, isLoading])

  return (
    <section className="rounded-3xl border border-slate-800/80 bg-slate-900/70 p-5 shadow-lg shadow-black/30">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-xs uppercase tracking-[0.2em] text-emerald-300/80">
            Today
          </p>
          <h2 className="text-lg font-semibold text-white">
            {formatDateLabel(dateKey)}
          </h2>
        </div>
        <div
          className={`text-xs text-slate-400 ${
            isLoading ? 'opacity-60' : ''
          }`}
        >
          {`${displayEntryCount} entries`}
        </div>
      </div>

      <div className="mt-5 grid gap-4">
        <div className="rounded-2xl border border-slate-800/70 bg-slate-950/60 p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs uppercase tracking-[0.16em] text-slate-400">
                Calories
              </p>
              <p className="text-2xl font-semibold text-white">{calories}</p>
            </div>
            <div className="text-right text-xs text-slate-400">
              {calorieGoal ? `Goal ${calorieGoal}` : 'No goal'}
            </div>
          </div>
          <div className="mt-3 h-2 rounded-full bg-slate-800/80">
            <div
              className="h-full rounded-full bg-emerald-400"
              style={{ width: `${getProgress(calories, calorieGoal)}%` }}
            />
          </div>
        </div>

        <div className="rounded-2xl border border-slate-800/70 bg-slate-950/60 p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs uppercase tracking-[0.16em] text-slate-400">
                Protein
              </p>
              <p className="text-2xl font-semibold text-white">{protein}g</p>
            </div>
            <div className="text-right text-xs text-slate-400">
              {proteinGoal ? `Goal ${proteinGoal}g` : 'No goal'}
            </div>
          </div>
          <div className="mt-3 h-2 rounded-full bg-slate-800/80">
            <div
              className="h-full rounded-full bg-sky-400"
              style={{ width: `${getProgress(protein, proteinGoal)}%` }}
            />
          </div>
        </div>
      </div>
    </section>
  )
}

export default DashboardSummary
