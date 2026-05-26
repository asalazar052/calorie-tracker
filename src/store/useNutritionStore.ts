import { create } from 'zustand'
import { nutritionService } from '../services/nutrition/nutritionService'
import { getTodayKey, toDateKey } from '../utils/date'
import type {
  DailyNutritionSummary,
  FoodEntry,
  FoodItem,
  FoodItemInput,
  ManualFoodInput,
  MealType,
  UserGoals,
  UserGoalsInput,
} from '../types/nutrition'

interface NutritionState {
  selectedDate: string
  entries: FoodEntry[]
  savedFoods: FoodItem[]
  summary: DailyNutritionSummary | null
  goals: UserGoals | null
  isLoading: boolean
  isFoodsLoading: boolean
  loadDay: (date: Date) => Promise<void>
  loadSavedFoods: () => Promise<void>
  addSavedFood: (input: FoodItemInput) => Promise<void>
  updateSavedFood: (item: FoodItem) => Promise<void>
  deleteSavedFood: (id: string) => Promise<void>
  logSavedFood: (item: FoodItem, mealType: MealType) => Promise<void>
  addManualFood: (input: Omit<ManualFoodInput, 'dateKey'>) => Promise<void>
  deleteEntry: (id: string) => Promise<void>
  setSelectedDate: (date: Date) => Promise<void>
  saveGoals: (goals: UserGoalsInput) => Promise<void>
  exportEntries: () => Promise<string>
}

// Store orchestrates UI state while delegating persistence and calculations to the service layer.
export const useNutritionStore = create<NutritionState>((set, get) => ({
  selectedDate: getTodayKey(),
  entries: [],
  savedFoods: [],
  summary: null,
  goals: null,
  isLoading: false,
  isFoodsLoading: false,

  loadDay: async (date: Date) => {
    const dateKey = toDateKey(date)
    set({ isLoading: true, selectedDate: dateKey })

    try {
      const [entries, goals] = await Promise.all([
        nutritionService.getEntriesByDateKey(dateKey),
        nutritionService.getGoals(),
      ])

      const summary = nutritionService.calculateDailySummary(entries, dateKey)
      set({ entries, summary, goals, isLoading: false })
    } catch (error) {
      set({ isLoading: false })
      throw error
    }
  },

  loadSavedFoods: async () => {
    set({ isFoodsLoading: true })

    try {
      const items = await nutritionService.getFoodItems()
      const sorted = [...items].sort((a, b) => a.name.localeCompare(b.name))
      set({ savedFoods: sorted, isFoodsLoading: false })
    } catch (error) {
      set({ isFoodsLoading: false })
      throw error
    }
  },

  addSavedFood: async (input) => {
    const item = await nutritionService.createFoodItem(input)
    const nextFoods = [...get().savedFoods, item].sort((a, b) =>
      a.name.localeCompare(b.name),
    )
    set({ savedFoods: nextFoods })
  },

  updateSavedFood: async (item) => {
    const updated = await nutritionService.updateFoodItem(item)
    const nextFoods = get().savedFoods.map((existing) =>
      existing.id === updated.id ? updated : existing,
    )
    set({ savedFoods: nextFoods })
  },

  deleteSavedFood: async (id) => {
    await nutritionService.deleteFoodItem(id)
    const nextFoods = get().savedFoods.filter((item) => item.id !== id)
    set({ savedFoods: nextFoods })
  },

  logSavedFood: async (item, mealType) => {
    const dateKey = get().selectedDate
    const entry = await nutritionService.logSavedFood(item, dateKey, mealType)
    const nextEntries = [entry, ...get().entries].sort((a, b) =>
      b.loggedAt.localeCompare(a.loggedAt),
    )
    const summary = nutritionService.calculateDailySummary(nextEntries, dateKey)
    set({ entries: nextEntries, summary })
  },

  addManualFood: async (input) => {
    const dateKey = get().selectedDate
    const entry = await nutritionService.logManualEntry({
      ...input,
      dateKey,
    })

    const nextEntries = [entry, ...get().entries].sort((a, b) =>
      b.loggedAt.localeCompare(a.loggedAt),
    )
    const summary = nutritionService.calculateDailySummary(nextEntries, dateKey)
    set({ entries: nextEntries, summary })
  },

  deleteEntry: async (id) => {
    await nutritionService.deleteEntry(id)
    const nextEntries = get().entries.filter((entry) => entry.id !== id)
    const summary = nutritionService.calculateDailySummary(
      nextEntries,
      get().selectedDate,
    )
    set({ entries: nextEntries, summary })
  },

  setSelectedDate: async (date) => {
    await get().loadDay(date)
  },

  saveGoals: async (input) => {
    const goals = await nutritionService.saveGoals(input)
    set({ goals })
  },

  exportEntries: async () => {
    return nutritionService.exportEntriesCsv()
  },
}))
