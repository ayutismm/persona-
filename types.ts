export enum MealType {
  Breakfast = 'Breakfast',
  Lunch = 'Lunch',
  Snacks = 'Snacks',
  Dinner = 'Dinner'
}

export interface MealItems {
  main: string[];
  extras: string[];
  beverage: string[];
}

export interface DayMenu {
  day: string;
  [MealType.Breakfast]: MealItems;
  [MealType.Lunch]: MealItems;
  [MealType.Snacks]: MealItems;
  [MealType.Dinner]: MealItems;
}

export type WeeklyMenu = DayMenu[];