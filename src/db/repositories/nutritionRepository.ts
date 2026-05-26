import { db } from '../dexie'
import type { FoodEntry, FoodItem, UserGoals } from '../../types/nutrition'

const DEFAULT_GOALS_ID = 'default'

export const nutritionRepository = {
  async addFoodEntry(entry: FoodEntry): Promise<FoodEntry> {
    await db.foodEntries.add(entry)
    return entry
  },

  async addFoodItem(item: FoodItem): Promise<FoodItem> {
    await db.foodItems.add(item)
    return item
  },

  async getFoodItems(): Promise<FoodItem[]> {
    return db.foodItems.toArray()
  },

  async updateFoodItem(item: FoodItem): Promise<FoodItem> {
    await db.foodItems.put(item)
    return item
  },

  async deleteFoodItem(id: string): Promise<void> {
    await db.foodItems.delete(id)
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
