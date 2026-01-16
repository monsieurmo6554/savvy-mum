import { createClient, SupabaseClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || '';
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || '';

// Only create Supabase client if credentials are provided
let supabase: SupabaseClient | null = null;

if (supabaseUrl && supabaseAnonKey) {
  try {
    supabase = createClient(supabaseUrl, supabaseAnonKey);
  } catch (error) {
    console.warn('Failed to initialize Supabase:', error);
  }
} else {
  console.warn('Supabase credentials not configured. Using mock data.');
}

// Database schema (run this in Supabase SQL editor):
/*
-- Money Saving Tips
CREATE TABLE money_tips (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  title TEXT NOT NULL,
  content TEXT NOT NULL,
  category TEXT,
  is_premium BOOLEAN DEFAULT false,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Shopping Swaps
CREATE TABLE shopping_swaps (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  original_item TEXT NOT NULL,
  swap_item TEXT NOT NULL,
  savings_amount TEXT,
  savings_percentage NUMERIC,
  category TEXT,
  description TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Batch Cooking Meal Plans
CREATE TABLE meal_plans (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name TEXT NOT NULL,
  prep_time TEXT,
  servings INTEGER,
  ingredients JSONB,
  instructions JSONB,
  is_premium BOOLEAN DEFAULT false,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Cost Comparisons
CREATE TABLE cost_comparisons (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  item_name TEXT NOT NULL,
  store1_name TEXT,
  store1_price NUMERIC,
  store2_name TEXT,
  store2_price NUMERIC,
  savings NUMERIC,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Investment Lessons
CREATE TABLE investment_lessons (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  title TEXT NOT NULL,
  content TEXT NOT NULL,
  lesson_number INTEGER,
  is_premium BOOLEAN DEFAULT false,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- User Progress
CREATE TABLE user_progress (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES auth.users(id),
  lesson_id UUID REFERENCES investment_lessons(id),
  completed BOOLEAN DEFAULT false,
  completed_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(user_id, lesson_id)
);

-- Enable Row Level Security
ALTER TABLE money_tips ENABLE ROW LEVEL SECURITY;
ALTER TABLE shopping_swaps ENABLE ROW LEVEL SECURITY;
ALTER TABLE meal_plans ENABLE ROW LEVEL SECURITY;
ALTER TABLE cost_comparisons ENABLE ROW LEVEL SECURITY;
ALTER TABLE investment_lessons ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_progress ENABLE ROW LEVEL SECURITY;

-- Public read access for tips (filtered by premium status in app)
CREATE POLICY "Public can view tips"
  ON money_tips FOR SELECT
  USING (true);

-- Public read access for swaps
CREATE POLICY "Public can view swaps"
  ON shopping_swaps FOR SELECT
  USING (true);

-- Public read access for meal plans
CREATE POLICY "Public can view meal plans"
  ON meal_plans FOR SELECT
  USING (true);

-- Users can only view their own progress
CREATE POLICY "Users can view own progress"
  ON user_progress FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Users can update own progress"
  ON user_progress FOR UPDATE
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own progress"
  ON user_progress FOR INSERT
  WITH CHECK (auth.uid() = user_id);
*/

// Mock data for development
const mockTips = [
  {
    id: '1',
    title: 'Buy Store Brands',
    content: 'Store brand products are often 30-40% cheaper than name brands and usually have the same quality. Try switching to store brands for items like cereal, pasta, and cleaning supplies.',
    category: 'Shopping',
    is_premium: false,
    created_at: new Date().toISOString()
  },
  {
    id: '2',
    title: 'Meal Planning Saves Money',
    content: 'Plan your meals for the week and make a shopping list. This prevents impulse buys and reduces food waste. You can save up to £50 per week by planning ahead!',
    category: 'Cooking',
    is_premium: false,
    created_at: new Date().toISOString()
  },
  {
    id: '3',
    title: 'Premium Tip: Batch Cooking Mastery',
    content: 'Master the art of batch cooking to save both time and money. Cook large portions on weekends and freeze in portions. This advanced technique can save you 10+ hours per week and reduce your food costs by 25%.',
    category: 'Cooking',
    is_premium: true,
    created_at: new Date().toISOString()
  }
];

// Helper functions
export const getMoneyTips = async () => {
  if (!supabase) {
    // Return mock data if Supabase is not configured
    return mockTips;
  }
  
  try {
    const { data, error } = await supabase
      .from('money_tips')
      .select('*')
      .order('created_at', { ascending: false });
    
    if (error) {
      console.error('Supabase error:', error);
      return mockTips; // Fallback to mock data
    }
    return data || [];
  } catch (error) {
    console.error('Error fetching tips:', error);
    return mockTips; // Fallback to mock data
  }
};

const mockSwaps = [
  {
    id: '1',
    original_item: 'Brand name cereal',
    swap_item: 'Store brand cereal',
    savings_amount: 'Save £2-3 per box',
    savings_percentage: 35,
    category: 'Groceries',
    description: 'Store brands often have the same quality at 30-40% less cost',
    created_at: new Date().toISOString()
  },
  {
    id: '2',
    original_item: 'Pre-cut vegetables',
    swap_item: 'Whole vegetables',
    savings_amount: 'Save 50%',
    savings_percentage: 50,
    category: 'Groceries',
    description: 'Buy whole and cut yourself - it takes 5 minutes and saves half the cost',
    created_at: new Date().toISOString()
  }
];

export const getShoppingSwaps = async (searchTerm?: string) => {
  if (!supabase) {
    // Return mock data if Supabase is not configured
    let filtered = mockSwaps;
    if (searchTerm) {
      filtered = mockSwaps.filter(swap =>
        swap.original_item.toLowerCase().includes(searchTerm.toLowerCase()) ||
        swap.swap_item.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }
    return filtered;
  }
  
  try {
    let query = supabase
      .from('shopping_swaps')
      .select('*')
      .order('created_at', { ascending: false });
    
    if (searchTerm) {
      query = query.or(`original_item.ilike.%${searchTerm}%,swap_item.ilike.%${searchTerm}%`);
    }
    
    const { data, error } = await query;
    if (error) {
      console.error('Supabase error:', error);
      return mockSwaps;
    }
    return data || [];
  } catch (error) {
    console.error('Error fetching swaps:', error);
    return mockSwaps;
  }
};

const mockMealPlans = [
  {
    id: '1',
    name: 'Sunday Prep: Chicken & Veggies',
    prep_time: '2 hours',
    servings: 8,
    ingredients: ['2kg chicken thighs', 'Mixed vegetables', 'Rice', 'Seasonings'],
    instructions: [
      'Cook chicken in batches',
      'Roast vegetables',
      'Prepare rice',
      'Portion into containers'
    ],
    is_premium: false,
    created_at: new Date().toISOString()
  }
];

export const getMealPlans = async () => {
  if (!supabase) {
    return mockMealPlans;
  }
  
  try {
    const { data, error } = await supabase
      .from('meal_plans')
      .select('*')
      .order('created_at', { ascending: false });
    
    if (error) {
      console.error('Supabase error:', error);
      return mockMealPlans;
    }
    return data || [];
  } catch (error) {
    console.error('Error fetching meal plans:', error);
    return mockMealPlans;
  }
};

const mockLessons = [
  {
    id: '1',
    title: 'Introduction to Investing',
    content: 'Learn the basics of investing and why it matters for your financial future.',
    lesson_number: 1,
    is_premium: false,
    created_at: new Date().toISOString()
  },
  {
    id: '2',
    title: 'Understanding Risk',
    content: 'Learn about different types of investment risk and how to manage them.',
    lesson_number: 2,
    is_premium: true,
    created_at: new Date().toISOString()
  },
  {
    id: '3',
    title: 'Getting Started with Stocks',
    content: 'A beginner-friendly guide to investing in stocks.',
    lesson_number: 3,
    is_premium: true,
    created_at: new Date().toISOString()
  }
];

export const getInvestmentLessons = async () => {
  if (!supabase) {
    return mockLessons;
  }
  
  try {
    const { data, error } = await supabase
      .from('investment_lessons')
      .select('*')
      .order('lesson_number', { ascending: true });
    
    if (error) {
      console.error('Supabase error:', error);
      return mockLessons;
    }
    return data || [];
  } catch (error) {
    console.error('Error fetching lessons:', error);
    return mockLessons;
  }
};

export const saveUserProgress = async (lessonId: string, completed: boolean) => {
  if (!supabase) {
    console.warn('Supabase not configured. Progress not saved.');
    return null;
  }
  
  try {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) {
      throw new Error('User not authenticated');
    }

    const { data, error } = await supabase
      .from('user_progress')
      .upsert({
        user_id: user.id,
        lesson_id: lessonId,
        completed,
        completed_at: completed ? new Date().toISOString() : null
      }, {
        onConflict: 'user_id,lesson_id'
      });
    
    if (error) {
      console.error('Supabase error:', error);
      throw error;
    }
    return data;
  } catch (error) {
    console.error('Error saving progress:', error);
    throw error;
  }
};
