export interface MoneyTip {
  id: string;
  title: string;
  content: string;
  category?: string;
  is_premium: boolean;
  created_at: string;
  updated_at: string;
}

export interface ShoppingSwap {
  id: string;
  original_item: string;
  swap_item: string;
  savings_amount?: string;
  savings_percentage?: number;
  category?: string;
  description?: string;
  created_at: string;
}

export interface MealPlan {
  id: string;
  name: string;
  prep_time?: string;
  servings?: number;
  ingredients: string[];
  instructions: string[];
  is_premium: boolean;
  created_at: string;
}

export interface CostComparison {
  id: string;
  item_name: string;
  store1_name?: string;
  store1_price?: number;
  store2_name?: string;
  store2_price?: number;
  savings?: number;
  created_at: string;
}

export interface InvestmentLesson {
  id: string;
  title: string;
  content: string;
  lesson_number?: number;
  is_premium: boolean;
  created_at: string;
}

export interface UserProgress {
  id: string;
  user_id: string;
  lesson_id: string;
  completed: boolean;
  completed_at?: string;
  created_at: string;
}
