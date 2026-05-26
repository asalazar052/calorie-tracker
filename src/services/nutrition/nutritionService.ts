import { nutritionRepository } from '../../db/repositories/nutritionRepository'
import { toDateKey } from '../../utils/date'
import type {
  DailyNutritionSummary,
  FoodEntry,
  ManualFoodInput,
  UserGoals,
  UserGoalsInput,
} from '../../types/nutrition'

const DEFAULT_GOALS: UserGoals = {
  id: 'default',
  calories: 2000,
  protein: 150,
  updatedAt: new Date().toISOString(),
}

const buildSummary = (
  entries: FoodEntry[],
  dateKey: string,
): DailyNutritionSummary => {
  const totals = entries.reduce(
    (acc, entry) => {
      acc.calories += entry.calories
      acc.protein += entry.protein

      if (entry.carbs !== undefined) {
        acc.carbs = (acc.carbs ?? 0) + entry.carbs
      }

      if (entry.fat !== undefined) {
        acc.fat = (acc.fat ?? 0) + entry.fat
      }

      return acc
    },
    {
      calories: 0,
      protein: 0,
      carbs: undefined as number | undefined,
      fat: undefined as number | undefined,
    },
  )

  return {
    dateKey,
    calories: totals.calories,
    protein: totals.protein,
    carbs: totals.carbs,
    fat: totals.fat,
    entryCount: entries.length,
  }
}

export const nutritionService = {
  async logManualEntry(input: ManualFoodInput): Promise<FoodEntry> {
    const now = new Date().toISOString()
    const entry: FoodEntry = {
      id: crypto.randomUUID(),
      dateKey: input.dateKey,
      mealType: input.mealType,
      foodName: input.foodName.trim(),
      calories: input.calories,
      protein: input.protein,
      carbs: input.carbs,
      fat: input.fat,
      quantity: input.quantity,
      unit: input.unit,
      loggedAt: input.loggedAt ?? now,
      createdAt: now,
    }

    await nutritionRepository.addFoodEntry(entry)
    return entry
  },

  async deleteEntry(id: string): Promise<void> {
    await nutritionRepository.deleteFoodEntry(id)
  },

  async getEntriesByDateKey(dateKey: string): Promise<FoodEntry[]> {
    return nutritionRepository.getEntriesByDate(dateKey)
  },

  async getEntriesForDate(date: Date): Promise<FoodEntry[]> {
    return nutritionRepository.getEntriesByDate(toDateKey(date))
  },

  calculateDailySummary(
    entries: FoodEntry[],
    dateKey: string,
  ): DailyNutritionSummary {
    return buildSummary(entries, dateKey)
  },

  async getGoals(): Promise<UserGoals> {
    const goals = await nutritionRepository.getGoals()
    return goals ?? DEFAULT_GOALS
  },

  async saveGoals(input: UserGoalsInput): Promise<UserGoals> {
    const goals: UserGoals = {
      ...DEFAULT_GOALS,
      ...input,
      updatedAt: new Date().toISOString(),
    }

    return nutritionRepository.saveGoals(goals)
  },
}
