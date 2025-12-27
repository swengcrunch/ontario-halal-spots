export interface Restaurant {
  id: string;
  name: string;
  description: string;
  address: string;
  city: string;
  province: string;
  postal_code: string | null;
  phone: string | null;
  website: string | null;
  image_url: string | null;
  cuisine_type: string;
  category: string;
  price_range: string | null;
  rating: number | null;
  is_featured: boolean;
}

export interface RestaurantFeature {
  id: string;
  restaurant_id: string;
  feature: string;
}

export interface Database {
  public: {
    Tables: {
      restaurants: {
        Row: {
          id: string;
          name: string;
          description: string;
          address: string;
          city: string;
          province: string;
          postal_code: string | null;
          phone: string | null;
          website: string | null;
          image_url: string | null;
          cuisine_type: string;
          category: string;
          price_range: string | null;
          rating: number | null;
          is_featured: boolean | null;
          created_at: string | null;
          updated_at: string | null;
        };
        Insert: {
          id?: string;
          name: string;
          description?: string;
          address?: string;
          city?: string;
          province?: string;
          postal_code?: string | null;
          phone?: string | null;
          website?: string | null;
          image_url?: string | null;
          cuisine_type?: string;
          category?: string;
          price_range?: string | null;
          rating?: number | null;
          is_featured?: boolean | null;
          created_at?: string | null;
          updated_at?: string | null;
        };
        Update: {
          id?: string;
          name?: string;
          description?: string;
          address?: string;
          city?: string;
          province?: string;
          postal_code?: string | null;
          phone?: string | null;
          website?: string | null;
          image_url?: string | null;
          cuisine_type?: string;
          category?: string;
          price_range?: string | null;
          rating?: number | null;
          is_featured?: boolean | null;
          created_at?: string | null;
          updated_at?: string | null;
        };
      };
      restaurant_features: {
        Row: {
          id: string;
          restaurant_id: string;
          feature: string;
          created_at: string | null;
        };
        Insert: {
          id?: string;
          restaurant_id: string;
          feature: string;
          created_at?: string | null;
        };
        Update: {
          id?: string;
          restaurant_id?: string;
          feature?: string;
          created_at?: string | null;
        };
      };
    };
  };
}

export type Restaurant = Database['public']['Tables']['restaurants']['Row'];
export type RestaurantFeature = Database['public']['Tables']['restaurant_features']['Row'];
