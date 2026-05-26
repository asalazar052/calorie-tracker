import { nutritionRepository } from '../../db/repositories/nutritionRepository'
import { toDateKey } from '../../utils/date'
import type {
  DailyNutritionSummary,
  FoodItem,
  FoodItemInput,
  FoodEntry,
  ManualFoodInput,
  MealType,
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

const escapeCsvValue = (value: string | number): string => {
  const stringValue = String(value)
  if (/[,"\n]/.test(stringValue)) {
    return `"${stringValue.replace(/"/g, '""')}"`
  }
  return stringValue
}

const buildCsv = (entries: FoodEntry[]): string => {
  const header = [
    'dateKey',
    'mealType',
    'foodName',
    'calories',
    'protein',
    'carbs',
    'fat',
    'quantity',
    'unit',
    'loggedAt',
  ]

  const rows = entries.map((entry) =>
    [
      entry.dateKey,
      entry.mealType,
      entry.foodName,
      entry.calories,
      entry.protein,
      entry.carbs ?? '',
      entry.fat ?? '',
      entry.quantity,
      entry.unit,
      entry.loggedAt,
    ]
      .map(escapeCsvValue)
      .join(','),
  )

  return [header.join(','), ...rows].join('\n')
}

export const nutritionService = {
  async createFoodItem(input: FoodItemInput): Promise<FoodItem> {
    const now = new Date().toISOString()
    const item: FoodItem = {
      id: crypto.randomUUID(),
      name: input.name.trim(),
      calories: input.calories,
      protein: input.protein,
      carbs: input.carbs,
      fat: input.fat,
      defaultQuantity: input.defaultQuantity,
      defaultUnit: input.defaultUnit,
      createdAt: now,
      updatedAt: now,
    }

    await nutritionRepository.addFoodItem(item)
    return item
  },

  async getFoodItems(): Promise<FoodItem[]> {
    return nutritionRepository.getFoodItems()
  },

  async updateFoodItem(item: FoodItem): Promise<FoodItem> {
    const updatedItem = { ...item, updatedAt: new Date().toISOString() }
    await nutritionRepository.updateFoodItem(updatedItem)
    return updatedItem
  },

  async deleteFoodItem(id: string): Promise<void> {
    await nutritionRepository.deleteFoodItem(id)
  },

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

  async logSavedFood(
    item: FoodItem,
    dateKey: string,
    mealType: MealType,
  ): Promise<FoodEntry> {
    const now = new Date().toISOString()
    const entry: FoodEntry = {
      id: crypto.randomUUID(),
      dateKey,
      mealType,
      foodName: item.name.trim(),
      calories: item.calories,
      protein: item.protein,
      carbs: item.carbs,
      fat: item.fat,
      quantity: item.defaultQuantity ?? 1,
      unit: item.defaultUnit ?? 'serving',
      loggedAt: now,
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

  async exportEntriesCsv(): Promise<string> {
    const entries = await nutritionRepository.getAllEntries()
    const sorted = [...entries].sort((a, b) => {
      if (a.dateKey === b.dateKey) {
        return a.loggedAt.localeCompare(b.loggedAt)
      }
      return a.dateKey.localeCompare(b.dateKey)
    })
    return buildCsv(sorted)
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
