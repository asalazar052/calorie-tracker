export type MealType = 'breakfast' | 'lunch' | 'dinner' | 'snack'

export type UnitType = 'g' | 'serving'

export const MEAL_TYPE_OPTIONS: Array<{ value: MealType; label: string }> = [
  { value: 'breakfast', label: 'Breakfast' },
  { value: 'lunch', label: 'Lunch' },
  { value: 'dinner', label: 'Dinner' },
  { value: 'snack', label: 'Snack' },
]

export const UNIT_OPTIONS: Array<{ value: UnitType; label: string }> = [
  { value: 'g', label: 'Grams' },
  { value: 'serving', label: 'Servings' },
]

export interface FoodItem {
  id: string
  name: string
  calories: number
  protein: number
  carbs?: number
  fat?: number
  defaultQuantity?: number
  defaultUnit?: UnitType
  createdAt: string
  updatedAt?: string
}

export interface FoodItemInput {
  name: string
  calories: number
  protein: number
  carbs?: number
  fat?: number
  defaultQuantity?: number
  defaultUnit?: UnitType
}

export interface FoodEntry {
  id: string
  dateKey: string
  mealType: MealType
  foodName: string
  calories: number
  protein: number
  carbs?: number
  fat?: number
  quantity: number
  unit: UnitType
  loggedAt: string
  createdAt: string
}

export interface DailyNutritionSummary {
  dateKey: string
  calories: number
  protein: number
  carbs?: number
  fat?: number
  entryCount: number
}

export interface UserGoals {
  id: string
  calories: number
  protein: number
  carbs?: number
  fat?: number
  updatedAt: string
}

export interface UserGoalsInput {
  calories: number
  protein: number
  carbs?: number
  fat?: number
}

export interface ManualFoodInput {
  foodName: string
  calories: number
  protein: number
  carbs?: number
  fat?: number
  quantity: number
  unit: UnitType
  mealType: MealType
  dateKey: string
  loggedAt?: string
}
