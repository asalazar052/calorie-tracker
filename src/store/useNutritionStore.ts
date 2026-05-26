import { create } from 'zustand'
import { nutritionService } from '../services/nutrition/nutritionService'
import { getTodayKey, toDateKey } from '../utils/date'
import type {
  DailyNutritionSummary,
  FoodEntry,
  ManualFoodInput,
  UserGoals,
  UserGoalsInput,
} from '../types/nutrition'

interface NutritionState {
  selectedDate: string
  entries: FoodEntry[]
  summary: DailyNutritionSummary | null
  goals: UserGoals | null
  isLoading: boolean
  loadDay: (date: Date) => Promise<void>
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
  summary: null,
  goals: null,
  isLoading: false,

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
