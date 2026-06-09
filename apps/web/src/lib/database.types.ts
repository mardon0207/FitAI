export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[];

export type Database = {
  __InternalSupabase: {
    PostgrestVersion: '14.5';
  };
  public: {
    Tables: {
      activity_logs: {
        Row: {
          activity_type: string;
          amount: number;
          created_at: string | null;
          entry_date: string;
          id: string;
          kcal_burned: number;
          label: string;
          unit: string;
          user_id: string;
        };
        Insert: {
          activity_type: string;
          amount: number;
          created_at?: string | null;
          entry_date: string;
          id?: string;
          kcal_burned: number;
          label: string;
          unit: string;
          user_id: string;
        };
        Update: {
          activity_type?: string;
          amount?: number;
          created_at?: string | null;
          entry_date?: string;
          id?: string;
          kcal_burned?: number;
          label?: string;
          unit?: string;
          user_id?: string;
        };
        Relationships: [];
      };
      diary_entries: {
        Row: {
          amount: number | null;
          carbs: number | null;
          created_at: string;
          entry_date: string;
          fat: number | null;
          food_id: string;
          grams: number | null;
          id: string;
          kcal: number | null;
          meal_type: string | null;
          micros: Json | null;
          name: string | null;
          protein: number | null;
          unit: string | null;
          user_id: string;
        };
        Insert: {
          amount?: number | null;
          carbs?: number | null;
          created_at?: string;
          entry_date: string;
          fat?: number | null;
          food_id: string;
          grams?: number | null;
          id: string;
          kcal?: number | null;
          meal_type?: string | null;
          micros?: Json | null;
          name?: string | null;
          protein?: number | null;
          unit?: string | null;
          user_id: string;
        };
        Update: {
          amount?: number | null;
          carbs?: number | null;
          created_at?: string;
          entry_date?: string;
          fat?: number | null;
          food_id?: string;
          grams?: number | null;
          id?: string;
          kcal?: number | null;
          meal_type?: string | null;
          micros?: Json | null;
          name?: string | null;
          protein?: number | null;
          unit?: string | null;
          user_id?: string;
        };
        Relationships: [];
      };
      foods: {
        Row: FoodCatalogRow;
        Insert: FoodCatalogInsert;
        Update: FoodCatalogUpdate;
        Relationships: [];
      };
      profiles: {
        Row: {
          activity_level: string | null;
          birth_date: string | null;
          created_at: string;
          full_name: string | null;
          gender: string | null;
          goal: string | null;
          height: number | null;
          id: string;
          photo_url: string | null;
          role: string | null;
          updated_at: string;
          weight: number | null;
        };
        Insert: {
          activity_level?: string | null;
          birth_date?: string | null;
          created_at?: string;
          full_name?: string | null;
          gender?: string | null;
          goal?: string | null;
          height?: number | null;
          id: string;
          photo_url?: string | null;
          role?: string | null;
          updated_at?: string;
          weight?: number | null;
        };
        Update: {
          activity_level?: string | null;
          birth_date?: string | null;
          created_at?: string;
          full_name?: string | null;
          gender?: string | null;
          goal?: string | null;
          height?: number | null;
          id?: string;
          photo_url?: string | null;
          role?: string | null;
          updated_at?: string;
          weight?: number | null;
        };
        Relationships: [];
      };
      recipe_ingredients: {
        Row: {
          grams: number;
          ingredient_slug: string;
          recipe_slug: string;
        };
        Insert: {
          grams: number;
          ingredient_slug: string;
          recipe_slug: string;
        };
        Update: {
          grams?: number;
          ingredient_slug?: string;
          recipe_slug?: string;
        };
        Relationships: [
          {
            foreignKeyName: 'recipe_ingredients_ingredient_slug_fkey';
            columns: ['ingredient_slug'];
            isOneToOne: false;
            referencedRelation: 'foods';
            referencedColumns: ['slug'];
          },
          {
            foreignKeyName: 'recipe_ingredients_recipe_slug_fkey';
            columns: ['recipe_slug'];
            isOneToOne: false;
            referencedRelation: 'recipes';
            referencedColumns: ['slug'];
          },
        ];
      };
      recipes: {
        Row: {
          carbs_per_100g: number | null;
          category: string | null;
          created_at: string | null;
          default_unit: string | null;
          emoji: string | null;
          fat_per_100g: number | null;
          grams_per_unit: number | null;
          kcal_per_100g: number | null;
          name_en: string | null;
          name_ru: string | null;
          name_uz: string;
          protein_per_100g: number | null;
          serving_grams: number | null;
          servings: number | null;
          slug: string;
        };
        Insert: {
          carbs_per_100g?: number | null;
          category?: string | null;
          created_at?: string | null;
          default_unit?: string | null;
          emoji?: string | null;
          fat_per_100g?: number | null;
          grams_per_unit?: number | null;
          kcal_per_100g?: number | null;
          name_en?: string | null;
          name_ru?: string | null;
          name_uz: string;
          protein_per_100g?: number | null;
          serving_grams?: number | null;
          servings?: number | null;
          slug: string;
        };
        Update: {
          carbs_per_100g?: number | null;
          category?: string | null;
          created_at?: string | null;
          default_unit?: string | null;
          emoji?: string | null;
          fat_per_100g?: number | null;
          grams_per_unit?: number | null;
          kcal_per_100g?: number | null;
          name_en?: string | null;
          name_ru?: string | null;
          name_uz?: string;
          protein_per_100g?: number | null;
          serving_grams?: number | null;
          servings?: number | null;
          slug?: string;
        };
        Relationships: [];
      };
      steps_logs: {
        Row: {
          entry_date: string;
          steps: number;
          user_id: string;
        };
        Insert: {
          entry_date: string;
          steps: number;
          user_id: string;
        };
        Update: {
          entry_date?: string;
          steps?: number;
          user_id?: string;
        };
        Relationships: [];
      };
      uq_products: {
        Row: FoodCatalogRow;
        Insert: FoodCatalogInsert;
        Update: FoodCatalogUpdate;
        Relationships: [];
      };
      water_logs: {
        Row: {
          amount_ml: number;
          created_at: string;
          entry_date: string;
          id: string;
          user_id: string;
        };
        Insert: {
          amount_ml: number;
          created_at?: string;
          entry_date: string;
          id: string;
          user_id: string;
        };
        Update: {
          amount_ml?: number;
          created_at?: string;
          entry_date?: string;
          id?: string;
          user_id?: string;
        };
        Relationships: [];
      };
      weight_logs: {
        Row: {
          created_at: string;
          entry_date: string;
          id: string;
          note: string | null;
          user_id: string;
          weight_kg: number;
        };
        Insert: {
          created_at?: string;
          entry_date: string;
          id: string;
          note?: string | null;
          user_id: string;
          weight_kg: number;
        };
        Update: {
          created_at?: string;
          entry_date?: string;
          id?: string;
          note?: string | null;
          user_id?: string;
          weight_kg?: number;
        };
        Relationships: [];
      };
    };
    Views: Record<string, never>;
    Functions: {
      search_foods: {
        Args: { search_lang?: string; search_query: string };
        Returns: {
          carbs_g: number;
          category: string;
          emoji: string;
          fat_g: number;
          id: string;
          is_recipe: boolean;
          kcal_per_100g: number;
          name: string;
          photo_url: string;
          protein_g: number;
        }[];
      };
    };
    Enums: Record<string, never>;
    CompositeTypes: Record<string, never>;
  };
};

export type Tables<TableName extends keyof Database['public']['Tables']> =
  Database['public']['Tables'][TableName]['Row'];

export type TablesInsert<TableName extends keyof Database['public']['Tables']> =
  Database['public']['Tables'][TableName]['Insert'];

export type TablesUpdate<TableName extends keyof Database['public']['Tables']> =
  Database['public']['Tables'][TableName]['Update'];

type FoodCatalogRow = {
  category: string | null;
  created_at: string | null;
  default_unit: string | null;
  emoji: string | null;
  grams_per_unit: number | null;
  name_en: string | null;
  name_ru: string | null;
  name_uz: string;
  per_100g: FoodPer100g;
  slug: string;
};

type FoodCatalogInsert = {
  category?: string | null;
  created_at?: string | null;
  default_unit?: string | null;
  emoji?: string | null;
  grams_per_unit?: number | null;
  name_en?: string | null;
  name_ru?: string | null;
  name_uz: string;
  per_100g: FoodPer100g;
  slug: string;
};

type FoodCatalogUpdate = {
  category?: string | null;
  created_at?: string | null;
  default_unit?: string | null;
  emoji?: string | null;
  grams_per_unit?: number | null;
  name_en?: string | null;
  name_ru?: string | null;
  name_uz?: string;
  per_100g?: FoodPer100g;
  slug?: string;
};

type FoodPer100g = {
  kcal: number;
  protein: number;
  carbs: number;
  fat: number;
  type?: string;
  micros?: Record<string, number>;
};
