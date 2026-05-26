import Dexie, { type Table } from 'dexie'
import type { FoodEntry, FoodItem, UserGoals } from '../types/nutrition'

// Centralized Dexie instance keeps IndexedDB access consistent and testable.
export class NutritionTrackerDb extends Dexie {
  foodItems!: Table<FoodItem, string>
  foodEntries!: Table<FoodEntry, string>
  userGoals!: Table<UserGoals, string>

  constructor() {
    super('nutrition-tracker-db')
    this.version(1).stores({
      foodItems: 'id, name, createdAt',
      foodEntries: 'id, dateKey, mealType, createdAt',
      userGoals: 'id, updatedAt',
    })
  }
}

export const db = new NutritionTrackerDb()
