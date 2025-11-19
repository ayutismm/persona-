import { MealType } from '../types';

export const getCurrentDayIndex = (): number => {
  // 0 = Sunday, 1 = Monday, ..., 6 = Saturday
  // We want 0 = Monday, 6 = Sunday for our array index logic usually,
  // but let's match the native getDay() and adjust.
  const today = new Date().getDay();
  // Convert Sunday (0) to 6, Monday (1) to 0, etc.
  return today === 0 ? 6 : today - 1;
};

export const getCurrentMealType = (): MealType => {
  const hour = new Date().getHours();

  if (hour >= 0 && hour < 10) {
    return MealType.Breakfast;
  } else if (hour >= 10 && hour < 15) {
    return MealType.Lunch;
  } else if (hour >= 15 && hour < 18) {
    return MealType.Snacks;
  } else {
    return MealType.Dinner;
  }
};

export const getNextMealType = (current: MealType): MealType => {
  switch (current) {
    case MealType.Breakfast: return MealType.Lunch;
    case MealType.Lunch: return MealType.Snacks;
    case MealType.Snacks: return MealType.Dinner;
    case MealType.Dinner: return MealType.Breakfast;
  }
};