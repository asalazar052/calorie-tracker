import { useEffect, useState, type FormEvent } from 'react'
import type { UserGoals, UserGoalsInput } from '../../types/nutrition'

interface SettingsViewProps {
  goals: UserGoals | null
  isLoading: boolean
  onSaveGoals: (input: UserGoalsInput) => Promise<void>
  onExportCsv: () => Promise<string>
}

interface FormState {
  calories: string
  protein: string
}

const SettingsView = ({
  goals,
  isLoading,
  onSaveGoals,
  onExportCsv,
}: SettingsViewProps) => {
  const [formState, setFormState] = useState<FormState>({
    calories: '',
    protein: '',
  })
  const [error, setError] = useState<string | null>(null)
  const [saved, setSaved] = useState(false)
  const [exporting, setExporting] = useState(false)
  const [exportStatus, setExportStatus] = useState<string | null>(null)

  useEffect(() => {
    if (!goals) {
      return
    }

    setFormState({
      calories: String(goals.calories),
      protein: String(goals.protein),
    })
  }, [goals])

  const handleChange = (key: keyof FormState, value: string) => {
    setFormState((prev) => ({ ...prev, [key]: value }))
  }

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setError(null)
    setSaved(false)

    const calories = Number(formState.calories)
    const protein = Number(formState.protein)

    if (Number.isNaN(calories) || Number.isNaN(protein)) {
      setError('Enter calories and protein as numbers.')
      return
    }

    if (calories <= 0 || protein <= 0) {
      setError('Goals must be greater than zero.')
      return
    }

    await onSaveGoals({ calories, protein })
    setSaved(true)
  }

  const handleExport = async () => {
    setExportStatus(null)
    setExporting(true)

    try {
      const csv = await onExportCsv()
      const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' })
      const url = URL.createObjectURL(blob)
      const anchor = document.createElement('a')
      anchor.href = url
      anchor.download = `vibecalorie-export-${new Date().toISOString().slice(0, 10)}.csv`
      document.body.appendChild(anchor)
      anchor.click()
      anchor.remove()
      URL.revokeObjectURL(url)
      setExportStatus('CSV exported.')
    } catch {
      setExportStatus('Export failed. Try again.')
    } finally {
      setExporting(false)
    }
  }

  return (
    <section className="rounded-3xl border border-slate-800/80 bg-slate-900/70 p-6">
      <h3 className="text-lg font-semibold text-white">Settings</h3>
      <p className="mt-2 text-sm text-slate-400">
        Set simple daily targets for calories and protein.
      </p>

      <form className="mt-4 grid gap-4" onSubmit={handleSubmit}>
        <label className="grid gap-2 text-sm text-slate-300">
          Calories goal
          <input
            type="number"
            min="1"
            value={formState.calories}
            onChange={(event) => handleChange('calories', event.target.value)}
            className="h-12 rounded-2xl border border-slate-800 bg-slate-950/70 px-4 text-base text-white outline-none focus:border-emerald-400"
            placeholder="2000"
          />
        </label>
        <label className="grid gap-2 text-sm text-slate-300">
          Protein goal (g)
          <input
            type="number"
            min="1"
            value={formState.protein}
            onChange={(event) => handleChange('protein', event.target.value)}
            className="h-12 rounded-2xl border border-slate-800 bg-slate-950/70 px-4 text-base text-white outline-none focus:border-emerald-400"
            placeholder="150"
          />
        </label>

        {error ? <p className="text-sm text-rose-300">{error}</p> : null}
        {saved ? (
          <p className="text-sm text-emerald-300">Goals saved.</p>
        ) : null}

        <button
          type="submit"
          className="h-12 rounded-2xl bg-emerald-400 text-sm font-semibold text-slate-950 transition hover:bg-emerald-300 disabled:cursor-not-allowed disabled:opacity-60"
          disabled={isLoading}
        >
          Save goals
        </button>
      </form>

      <div className="mt-6 rounded-2xl border border-slate-800/70 bg-slate-950/60 p-4">
        <h4 className="text-sm font-semibold text-white">Backup</h4>
        <p className="mt-1 text-xs text-slate-400">
          Download a CSV of all logged entries.
        </p>
        <button
          type="button"
          onClick={handleExport}
          className="mt-3 h-11 w-full rounded-2xl border border-emerald-400/60 text-sm font-semibold text-emerald-200 transition hover:border-emerald-300 disabled:cursor-not-allowed disabled:opacity-60"
          disabled={exporting}
        >
          {exporting ? 'Exporting...' : 'Export CSV'}
        </button>
        {exportStatus ? (
          <p className="mt-2 text-xs text-slate-400">{exportStatus}</p>
        ) : null}
      </div>
    </section>
  )
}

export default SettingsView
