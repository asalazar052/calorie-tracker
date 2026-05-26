import type { UserGoals } from '../../types/nutrition'

interface SettingsViewProps {
  goals: UserGoals | null
}

const SettingsView = ({ goals }: SettingsViewProps) => {
  return (
    <section className="rounded-3xl border border-slate-800/80 bg-slate-900/70 p-6">
      <h3 className="text-lg font-semibold text-white">Settings</h3>
      <p className="mt-2 text-sm text-slate-400">
        Goals editing is coming soon. For now, VibeCalorie uses defaults.
      </p>
      {goals ? (
        <div className="mt-4 grid gap-2 rounded-2xl border border-slate-800/70 bg-slate-950/60 p-4 text-sm text-slate-300">
          <div className="flex items-center justify-between">
            <span>Calories goal</span>
            <span className="text-white">{goals.calories}</span>
          </div>
          <div className="flex items-center justify-between">
            <span>Protein goal</span>
            <span className="text-white">{goals.protein}g</span>
          </div>
        </div>
      ) : null}
    </section>
  )
}

export default SettingsView
