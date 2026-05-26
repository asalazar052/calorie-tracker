import { useState, type FormEvent } from 'react'
import { useNutritionStore } from '../../store/useNutritionStore'
import {
  MEAL_TYPE_OPTIONS,
  UNIT_OPTIONS,
  type MealType,
  type UnitType,
} from '../../types/nutrition'

interface FormState {
  foodName: string
  calories: string
  protein: string
  carbs: string
  fat: string
  quantity: string
  unit: UnitType
  mealType: MealType
}

const initialFormState: FormState = {
  foodName: '',
  calories: '',
  protein: '',
  carbs: '',
  fat: '',
  quantity: '1',
  unit: 'g',
  mealType: 'breakfast',
}

const FoodLogForm = () => {
  const addManualFood = useNutritionStore((state) => state.addManualFood)
  const isLoading = useNutritionStore((state) => state.isLoading)
  const [formState, setFormState] = useState<FormState>(initialFormState)
  const [error, setError] = useState<string | null>(null)

  const handleChange = (
    key: keyof FormState,
    value: string | MealType | UnitType,
  ) => {
    setFormState((prev) => ({ ...prev, [key]: value }))
  }

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setError(null)

    const foodName = formState.foodName.trim()
    const calories = Number(formState.calories)
    const protein = Number(formState.protein)
    const quantity = Number(formState.quantity)

    if (!foodName || Number.isNaN(calories) || Number.isNaN(protein)) {
      setError('Add a food name, calories, and protein to log an entry.')
      return
    }

    if (calories <= 0 || protein < 0) {
      setError('Calories must be greater than zero and protein must be 0+.')
      return
    }

    if (Number.isNaN(quantity) || quantity <= 0) {
      setError('Quantity must be a positive number.')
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

    await addManualFood({
      foodName,
      calories,
      protein,
      carbs,
      fat,
      quantity,
      unit: formState.unit,
      mealType: formState.mealType,
    })

    setFormState(initialFormState)
  }

  return (
    <section className="rounded-3xl border border-slate-800/80 bg-slate-900/70 p-5">
      <div className="mb-4">
        <h3 className="text-lg font-semibold text-white">Log food</h3>
        <p className="text-sm text-slate-400">
          Quick manual entry with calories and protein.
        </p>
      </div>

      <form className="grid gap-4" onSubmit={handleSubmit}>
        <label className="grid gap-2 text-sm text-slate-300">
          Food name
          <input
            type="text"
            value={formState.foodName}
            onChange={(event) => handleChange('foodName', event.target.value)}
            className="h-12 rounded-2xl border border-slate-800 bg-slate-950/70 px-4 text-base text-white outline-none focus:border-emerald-400"
            placeholder="Greek yogurt"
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
              placeholder="220"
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
              placeholder="18"
              required
            />
          </label>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <label className="grid gap-2 text-sm text-slate-300">
            Quantity
            <input
              type="number"
              inputMode="decimal"
              min="0.1"
              step="0.1"
              value={formState.quantity}
              onChange={(event) => handleChange('quantity', event.target.value)}
              className="h-12 rounded-2xl border border-slate-800 bg-slate-950/70 px-4 text-base text-white outline-none focus:border-emerald-400"
              placeholder="1"
            />
          </label>
          <label className="grid gap-2 text-sm text-slate-300">
            Unit
            <select
              value={formState.unit}
              onChange={(event) =>
                handleChange('unit', event.target.value as UnitType)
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

        <label className="grid gap-2 text-sm text-slate-300">
          Meal type
          <select
            value={formState.mealType}
            onChange={(event) =>
              handleChange('mealType', event.target.value as MealType)
            }
            className="h-12 rounded-2xl border border-slate-800 bg-slate-950/70 px-4 text-base text-white outline-none focus:border-emerald-400"
          >
            {MEAL_TYPE_OPTIONS.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </label>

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
              placeholder="28"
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
              placeholder="6"
            />
          </label>
        </div>

        {error ? <p className="text-sm text-rose-300">{error}</p> : null}

        <button
          type="submit"
          className="h-12 rounded-2xl bg-emerald-400 text-sm font-semibold text-slate-950 transition hover:bg-emerald-300 disabled:cursor-not-allowed disabled:opacity-60"
          disabled={isLoading}
        >
          Add entry
        </button>
      </form>
    </section>
  )
}

export default FoodLogForm
