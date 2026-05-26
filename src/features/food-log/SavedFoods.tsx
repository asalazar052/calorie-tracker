import { useEffect, useState, type FormEvent } from 'react'
import { useShallow } from 'zustand/react/shallow'
import { useNutritionStore } from '../../store/useNutritionStore'
import {
  MEAL_TYPE_OPTIONS,
  UNIT_OPTIONS,
  type MealType,
  type UnitType,
} from '../../types/nutrition'

interface FormState {
  name: string
  calories: string
  protein: string
  carbs: string
  fat: string
  defaultQuantity: string
  defaultUnit: UnitType
}

const initialFormState: FormState = {
  name: '',
  calories: '',
  protein: '',
  carbs: '',
  fat: '',
  defaultQuantity: '1',
  defaultUnit: 'serving',
}

const SavedFoods = () => {
  const {
    savedFoods,
    isFoodsLoading,
    isLoading,
    loadSavedFoods,
    addSavedFood,
    deleteSavedFood,
    logSavedFood,
  } = useNutritionStore(
    useShallow((state) => ({
      savedFoods: state.savedFoods,
      isFoodsLoading: state.isFoodsLoading,
      isLoading: state.isLoading,
      loadSavedFoods: state.loadSavedFoods,
      addSavedFood: state.addSavedFood,
      deleteSavedFood: state.deleteSavedFood,
      logSavedFood: state.logSavedFood,
    })),
  )

  const [formState, setFormState] = useState<FormState>(initialFormState)
  const [error, setError] = useState<string | null>(null)
  const [logMealType, setLogMealType] = useState<MealType>('snack')

  useEffect(() => {
    void loadSavedFoods()
  }, [loadSavedFoods])

  const handleChange = (key: keyof FormState, value: string | UnitType) => {
    setFormState((prev) => ({ ...prev, [key]: value }))
  }

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setError(null)

    const name = formState.name.trim()
    const calories = Number(formState.calories)
    const protein = Number(formState.protein)
    const defaultQuantity = Number(formState.defaultQuantity)

    if (!name || Number.isNaN(calories) || Number.isNaN(protein)) {
      setError('Add a name, calories, and protein to save a food.')
      return
    }

    if (calories <= 0 || protein < 0) {
      setError('Calories must be greater than zero and protein must be 0+.')
      return
    }

    if (Number.isNaN(defaultQuantity) || defaultQuantity <= 0) {
      setError('Serving size must be a positive number.')
      return
    }

    const carbs = formState.carbs ? Number(formState.carbs) : undefined
    const fat = formState.fat ? Number(formState.fat) : undefined

    if (Number.isNaN(carbs ?? 0) || Number.isNaN(fat ?? 0)) {
      setError('Optional carbs or fat values must be numbers.')
      return
    }

    if ((carbs ?? 0) < 0 || (fat ?? 0) < 0) {
      setError('Carbs and fat must be 0 or higher if provided.')
      return
    }

    await addSavedFood({
      name,
      calories,
      protein,
      carbs,
      fat,
      defaultQuantity,
      defaultUnit: formState.defaultUnit,
    })

    setFormState(initialFormState)
  }

  return (
    <section className="rounded-3xl border border-slate-800/80 bg-slate-900/70 p-5">
      <div className="mb-4">
        <h3 className="text-lg font-semibold text-white">Saved foods</h3>
        <p className="text-sm text-slate-400">
          Tap a saved food to log it for the selected day.
        </p>
      </div>

      <form className="grid gap-4" onSubmit={handleSubmit}>
        <label className="grid gap-2 text-sm text-slate-300">
          Food name
          <input
            type="text"
            value={formState.name}
            onChange={(event) => handleChange('name', event.target.value)}
            className="h-12 rounded-2xl border border-slate-800 bg-slate-950/70 px-4 text-base text-white outline-none focus:border-emerald-400"
            placeholder="Overnight oats"
            required
          />
        </label>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <label className="grid gap-2 text-sm text-slate-300">
            Calories
            <input
              type="number"
              inputMode="decimal"
              min="1"
              value={formState.calories}
              onChange={(event) => handleChange('calories', event.target.value)}
              className="h-12 rounded-2xl border border-slate-800 bg-slate-950/70 px-4 text-base text-white outline-none focus:border-emerald-400"
              placeholder="320"
              required
            />
          </label>
          <label className="grid gap-2 text-sm text-slate-300">
            Protein (g)
            <input
              type="number"
              inputMode="decimal"
              min="0"
              value={formState.protein}
              onChange={(event) => handleChange('protein', event.target.value)}
              className="h-12 rounded-2xl border border-slate-800 bg-slate-950/70 px-4 text-base text-white outline-none focus:border-emerald-400"
              placeholder="24"
              required
            />
          </label>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <label className="grid gap-2 text-sm text-slate-300">
            Serving size
            <input
              type="number"
              inputMode="decimal"
              min="0.1"
              step="0.1"
              value={formState.defaultQuantity}
              onChange={(event) =>
                handleChange('defaultQuantity', event.target.value)
              }
              className="h-12 rounded-2xl border border-slate-800 bg-slate-950/70 px-4 text-base text-white outline-none focus:border-emerald-400"
              placeholder="1"
            />
          </label>
          <label className="grid gap-2 text-sm text-slate-300">
            Unit
            <select
              value={formState.defaultUnit}
              onChange={(event) =>
                handleChange('defaultUnit', event.target.value as UnitType)
              }
              className="h-12 rounded-2xl border border-slate-800 bg-slate-950/70 px-4 text-base text-white outline-none focus:border-emerald-400"
            >
              {UNIT_OPTIONS.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </label>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <label className="grid gap-2 text-sm text-slate-300">
            Carbs (g, optional)
            <input
              type="number"
              inputMode="decimal"
              min="0"
              value={formState.carbs}
              onChange={(event) => handleChange('carbs', event.target.value)}
              className="h-12 rounded-2xl border border-slate-800 bg-slate-950/70 px-4 text-base text-white outline-none focus:border-emerald-400"
              placeholder="45"
            />
          </label>
          <label className="grid gap-2 text-sm text-slate-300">
            Fat (g, optional)
            <input
              type="number"
              inputMode="decimal"
              min="0"
              value={formState.fat}
              onChange={(event) => handleChange('fat', event.target.value)}
              className="h-12 rounded-2xl border border-slate-800 bg-slate-950/70 px-4 text-base text-white outline-none focus:border-emerald-400"
              placeholder="8"
            />
          </label>
        </div>

        {error ? <p className="text-sm text-rose-300">{error}</p> : null}

        <button
          type="submit"
          className="h-12 rounded-2xl bg-emerald-400 text-sm font-semibold text-slate-950 transition hover:bg-emerald-300 disabled:cursor-not-allowed disabled:opacity-60"
          disabled={isLoading}
        >
          Save food
        </button>
      </form>

      <div className="mt-6 border-t border-slate-800/70 pt-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h4 className="text-sm font-semibold text-white">Your foods</h4>
          <label className="flex items-center gap-2 text-xs text-slate-400">
            Log as
            <select
              value={logMealType}
              onChange={(event) =>
                setLogMealType(event.target.value as MealType)
              }
              className="h-9 rounded-full border border-slate-800 bg-slate-950/70 px-3 text-xs text-white"
            >
              {MEAL_TYPE_OPTIONS.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </label>
        </div>

        {isFoodsLoading ? (
          <p className="mt-3 text-sm text-slate-400">Loading foods...</p>
        ) : savedFoods.length === 0 ? (
          <div className="mt-3 rounded-2xl border border-dashed border-slate-800/80 bg-slate-950/40 p-4 text-center">
            <p className="text-sm text-slate-400">No saved foods yet.</p>
          </div>
        ) : (
          <div className="mt-3 grid gap-3">
            {savedFoods.map((item) => (
              <div
                key={item.id}
                className="rounded-3xl border border-slate-800/80 bg-slate-950/60 p-4"
              >
                <div className="flex items-start justify-between gap-4">
                  <button
                    type="button"
                    onClick={() => logSavedFood(item, logMealType)}
                    className="flex-1 text-left"
                    disabled={isLoading}
                  >
                    <p className="text-base font-semibold text-white">
                      {item.name}
                    </p>
                    <p className="mt-1 text-xs text-slate-400">
                      {item.calories} cal · {item.protein}g protein
                    </p>
                    <p className="mt-1 text-xs text-slate-500">
                      {item.defaultQuantity ?? 1} {item.defaultUnit ?? 'serving'}
                      {item.carbs !== undefined ? ` · ${item.carbs}g carbs` : ''}
                      {item.fat !== undefined ? ` · ${item.fat}g fat` : ''}
                    </p>
                  </button>
                  <button
                    type="button"
                    onClick={() => deleteSavedFood(item.id)}
                    className="rounded-full border border-rose-400/40 px-3 py-1 text-xs font-semibold text-rose-200 transition hover:border-rose-300"
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}

export default SavedFoods
