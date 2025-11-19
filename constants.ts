import { WeeklyMenu, MealType } from './types';

export const WEEKLY_MENU: WeeklyMenu = [
  {
    day: 'Monday',
    [MealType.Breakfast]: {
      main: ['Poha + Namkeen', 'Layered Butter Paratha + Aloo Gravy (Alt)'],
      extras: ['Onion + Lemon Pieces', 'Seasonal Mixed Fruit Pieces', 'Bread + Butter + Jam', 'Fresh Sprouts'],
      beverage: ['Milk + Bournvita', 'Tea + Coffee']
    },
    [MealType.Lunch]: {
      main: ['Veg Kofta / Lauki Chana Masala', 'Dal Makhani / Moong Masoor Dal', 'Rice', 'Butter Roti'],
      extras: ['Bundi Raita', 'Salad + Lemon + Pickle', 'Papad / Fryums', 'Masala Shikanji'],
      beverage: []
    },
    [MealType.Snacks]: {
      main: ['Aloo Chana Chaat', 'Ragda Pattice (Alt)'],
      extras: ['Pudina Chutney', 'Imli Chutney'],
      beverage: ['Tea + Coffee']
    },
    [MealType.Dinner]: {
      main: ['Seasonal Vegetable', 'Mix Dal / Dal Palak', 'Veg Pulao', 'Butter Roti'],
      extras: ['Salad + Lemon + Pickle', 'Rasam', 'Jalabi'],
      beverage: []
    }
  },
  {
    day: 'Tuesday',
    [MealType.Breakfast]: {
      main: ['Pao Bhaji', 'Chole Kulche (Alt)'],
      extras: ['Onion + Lemon Pieces', 'Seasonal Mixed Fruit Pieces', 'Bread + Butter + Jam', 'Fresh Sprouts'],
      beverage: ['Milk + Bournvita', 'Tea + Coffee']
    },
    [MealType.Lunch]: {
      main: ['Kadai Paneer', 'Methi Malai Paneer (Alt)', 'Rajma Masala', 'Jeera Rice', 'Butter Roti'],
      extras: ['Curd', 'Salad + Lemon + Pickle', 'Papad / Fryums'],
      beverage: []
    },
    [MealType.Snacks]: {
      main: ['Bread Pakora', 'Bread Roll (Alt)'],
      extras: ['Pudina Chutney', 'Imli Chutney'],
      beverage: ['Tea + Coffee', 'Rooh Afza Milkshake']
    },
    [MealType.Dinner]: {
      main: ['Aloo Gravy', 'Kala Chana / Chole', 'Rice', 'Poori + Butter Roti'],
      extras: ['Salad + Lemon + Pickle', 'Tomato Soup'],
      beverage: []
    }
  },
  {
    day: 'Wednesday',
    [MealType.Breakfast]: {
      main: ['Idli + Medu Vada + Sambhar', 'Coconut Chutney'],
      extras: ['Seasonal Mixed Fruit Pieces', 'Bread + Butter + Jam', 'Fresh Sprouts'],
      beverage: ['Milk + Bournvita', 'Tea + Coffee']
    },
    [MealType.Lunch]: {
      main: ['Aloo Jeera', 'Kadhi Pakoda', 'Rice', 'Butter Roti'],
      extras: ['Vegetable Raita', 'Salad + Lemon + Pickle', 'Papad / Fryums'],
      beverage: []
    },
    [MealType.Snacks]: {
      main: ['Bhel Puri / Jhal Muri (Alt)'],
      extras: ['Pudina Chutney', 'Imli Chutney'],
      beverage: ['Tea + Coffee', 'Masala Shikanji']
    },
    [MealType.Dinner]: {
      main: ['Egg Curry + Shahi Paneer / Palak Paneer', 'Mix Dal / Akka Masoor Dal', 'Jeera Rice', 'Butter Roti'],
      extras: ['Salad + Lemon', 'Rasam', 'Pickle', 'Rice Kheer / Seviyan Kheer'],
      beverage: []
    }
  },
  {
    day: 'Thursday',
    [MealType.Breakfast]: {
      main: ['Besan Chilla / Aloo Sandwich', 'Omelette', 'Tomato Ketchup'],
      extras: ['Seasonal Mixed Fruit Pieces', 'Bread + Butter + Jam', 'Fresh Sprouts', 'Corn Flakes'],
      beverage: ['Milk + Bournvita', 'Tea + Coffee']
    },
    [MealType.Lunch]: {
      main: ['Sev Tamatar', 'Papad Pyaz', 'Mix Dal', 'Rice', 'Butter Roti'],
      extras: ['Curd', 'Salad + Lemon + Pickle', 'Papad / Fryums', 'Masala Shikanji'],
      beverage: []
    },
    [MealType.Snacks]: {
      main: ['Maggi', 'Chowmein (Alt)'],
      extras: ['Tomato Ketchup'],
      beverage: ['Tea + Coffee']
    },
    [MealType.Dinner]: {
      main: ['Seasonal Vegetable', 'Lobia Dal / Arhar Dal', 'Veg Biryani', 'Butter Roti'],
      extras: ['Salad + Lemon + Pickle', 'Rasam'],
      beverage: []
    }
  },
  {
    day: 'Friday',
    [MealType.Breakfast]: {
      main: ['Upma / Masala Khichdi', 'Gatha', 'Kadhi / Palak Dal Tadka'],
      extras: ['Seasonal Mixed Fruit Pieces', 'Bread + Butter + Jam', 'Fresh Sprouts', 'Namkeen'],
      beverage: ['Milk + Bournvita', 'Tea + Coffee']
    },
    [MealType.Lunch]: {
      main: ['Dam Aloo / Aloo Pyaz', 'Jeera Rice', 'Butter Roti'],
      extras: ['Vegetable Raita', 'Salad + Lemon + Pickle', 'Papad / Fryums'],
      beverage: []
    },
    [MealType.Snacks]: {
      main: ['Fried Idli Masala', 'Poha'],
      extras: ['Tomato Ketchup'],
      beverage: ['Tea + Coffee']
    },
    [MealType.Dinner]: {
      main: ['Mix Veg', 'Pindi Chole / Soya Matar Masala', 'Rice', 'Butter Roti'],
      extras: ['Salad + Lemon + Pickle', 'Rasam', 'Moong Dal Halwa (Desi Ghee)'],
      beverage: []
    }
  },
  {
    day: 'Saturday',
    [MealType.Breakfast]: {
      main: ['Aloo Pyaz Parantha', 'Paneer Pyaz Parantha'],
      extras: ['Curd + Pickle + Sauce', 'Seasonal Mixed Fruit Pieces', 'Bread + Butter + Jam', 'Fresh Sprouts', 'Corn Flakes'],
      beverage: ['Milk + Bournvita', 'Tea + Coffee']
    },
    [MealType.Lunch]: {
      main: ['Seasonal Vegetable', 'Chana Dal Tadka / Moong Dal Tadka', 'Jeera Rice', 'Butter Roti'],
      extras: ['Fruit Raita', 'Salad + Lemon + Pickle', 'Papad / Fryums'],
      beverage: []
    },
    [MealType.Snacks]: {
      main: ['Samosa Chat', 'Vada Sambar'],
      extras: ['Pudina Chutney', 'Imli Chutney'],
      beverage: ['Tea + Coffee']
    },
    [MealType.Dinner]: {
      main: ['Masala Dosa + Onion Dosa + Sambar + Idli', 'Coconut Chutney', 'Veg Biryani'],
      extras: ['Salad + Lemon + Pickle', 'Fruit Custard', 'Rasam'],
      beverage: []
    }
  },
  {
    day: 'Sunday',
    [MealType.Breakfast]: {
      main: ['Choole + Puri + Bhature', 'Fried Chilly'],
      extras: ['Seasonal Mixed Fruit Pieces', 'Bread + Butter + Jam', 'Fresh Sprouts'],
      beverage: ['Milk + Bournvita', 'Tea + Coffee']
    },
    [MealType.Lunch]: {
      main: ['Paneer Bhurji / Paneer Butter Masala', 'Dal Fry', 'Veg Pulao', 'Butter Roti'],
      extras: ['Boondi Raita', 'Salad + Lemon + Pickle', 'Papad / Fryums', 'Ice Cream'],
      beverage: []
    },
    [MealType.Snacks]: {
      main: ['Veg Sandwich', 'Coleslaw Sandwich'],
      extras: [],
      beverage: ['Tea + Coffee']
    },
    [MealType.Dinner]: {
      main: ['Malai Kofta / Vegetable Shahi Korma', 'Rajma / Dal Makhani', 'Rice', 'Butter Roti'],
      extras: ['Salad + Lemon + Pickle', 'Rasam', 'Seasonal Smoothie / Shake'],
      beverage: []
    }
  }
];