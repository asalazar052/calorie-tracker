import { db } from '../dexie'
import type { FoodEntry, UserGoals } from '../../types/nutrition'

const DEFAULT_GOALS_ID = 'default'

export const nutritionRepository = {
  async addFoodEntry(entry: FoodEntry): Promise<FoodEntry> {
    await db.foodEntries.add(entry)
    return entry
  },

  async getEntriesByDate(dateKey: string): Promise<FoodEntry[]> {
    return db.foodEntries.where('dateKey').equals(dateKey).sortBy('createdAt')
  },

  async getAllEntries(): Promise<FoodEntry[]> {
    return db.foodEntries.toArray()
  },

  async deleteFoodEntry(id: string): Promise<void> {
    await db.foodEntries.delete(id)
  },

  async saveGoals(goals: UserGoals): Promise<UserGoals> {
    const savedGoals = { ...goals, id: DEFAULT_GOALS_ID }
    await db.userGoals.put(savedGoals)
    return savedGoals
  },

  async getGoals(): Promise<UserGoals | null> {
    const goals = await db.userGoals.get(DEFAULT_GOALS_ID)
    return goals ?? null
  },
}
