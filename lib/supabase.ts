import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

// Server-side client with service role key (for admin operations)
const supabaseAdmin = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
)

// Updated Database types to match the new comprehensive schema
export interface Database {
  public: {
    Tables: {
      // Users table with all new fields
      users: {
        Row: {
          id: string
          email: string
          password_hash: string
          full_name: string
          phone: string
          address: string
          city: string
          postal_code: string | null
          national_id: string | null
          user_type: 'CLIENT' | 'DRIVER' | 'ADMIN' | 'WAREHOUSE_MANAGER'
          status: 'ACTIVE' | 'INACTIVE' | 'PENDING' | 'SUSPENDED' | 'BANNED'
          profile_image_url: string | null
          date_of_birth: string | null
          gender: 'MALE' | 'FEMALE' | null
          
          // Driver specific fields
          license_number: string | null
          license_expiry: string | null
          license_category: string | null
          vehicle_type: string | null
          vehicle_plate: string | null
          vehicle_model: string | null
          vehicle_year: number | null
          vehicle_color: string | null
          bank_account: string | null
          rib: string | null
          emergency_contact: string | null
          emergency_phone: string | null
          rating: number
          total_deliveries: number
          is_available: boolean
          current_location: any | null // Geography type
          
          // Security
          email_verified: boolean
          phone_verified: boolean
          two_factor_enabled: boolean
          
          // Timestamps
          created_at: string
          updated_at: string
          last_login: string | null
          email_verified_at: string | null
          phone_verified_at: string | null
        }
        Insert: {
          id?: string
          email: string
          password_hash: string
          full_name: string
          phone: string
          address: string
          city: string
          postal_code?: string | null
          national_id?: string | null
          user_type: 'CLIENT' | 'DRIVER' | 'ADMIN' | 'WAREHOUSE_MANAGER'
          status?: 'ACTIVE' | 'INACTIVE' | 'PENDING' | 'SUSPENDED' | 'BANNED'
          profile_image_url?: string | null
          date_of_birth?: string | null
          gender?: 'MALE' | 'FEMALE' | null
          
          // Driver specific fields
          license_number?: string | null
          license_expiry?: string | null
          license_category?: string | null
          vehicle_type?: string | null
          vehicle_plate?: string | null
          vehicle_model?: string | null
          vehicle_year?: number | null
          vehicle_color?: string | null
          bank_account?: string | null
          rib?: string | null
          emergency_contact?: string | null
          emergency_phone?: string | null
          rating?: number
          total_deliveries?: number
          is_available?: boolean
          current_location?: any | null
          
          // Security
          email_verified?: boolean
          phone_verified?: boolean
          two_factor_enabled?: boolean
          
          // Timestamps
          created_at?: string
          updated_at?: string
          last_login?: string | null
          email_verified_at?: string | null
          phone_verified_at?: string | null
        }
        Update: {
          email?: string
          password_hash?: string
          full_name?: string
          phone?: string
          address?: string
          city?: string
          postal_code?: string | null
          national_id?: string | null
          user_type?: 'CLIENT' | 'DRIVER' | 'ADMIN' | 'WAREHOUSE_MANAGER'
          status?: 'ACTIVE' | 'INACTIVE' | 'PENDING' | 'SUSPENDED' | 'BANNED'
          profile_image_url?: string | null
          date_of_birth?: string | null
          gender?: 'MALE' | 'FEMALE' | null
          
          // Driver specific fields
          license_number?: string | null
          license_expiry?: string | null
          license_category?: string | null
          vehicle_type?: string | null
          vehicle_plate?: string | null
          vehicle_model?: string | null
          vehicle_year?: number | null
          vehicle_color?: string | null
          bank_account?: string | null
          rib?: string | null
          emergency_contact?: string | null
          emergency_phone?: string | null
          rating?: number
          total_deliveries?: number
          is_available?: boolean
          current_location?: any | null
          
          // Security
          email_verified?: boolean
          phone_verified?: boolean
          two_factor_enabled?: boolean
          
          // Timestamps
          updated_at?: string
          last_login?: string | null
          email_verified_at?: string | null
          phone_verified_at?: string | null
        }
      }
      
      // System settings table
      system_settings: {
        Row: {
          id: string
          category: string
          key: string
          value: string
          data_type: 'STRING' | 'INTEGER' | 'DECIMAL' | 'BOOLEAN' | 'JSON'
          description: string | null
          is_public: boolean
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          category: string
          key: string
          value: string
          data_type?: 'STRING' | 'INTEGER' | 'DECIMAL' | 'BOOLEAN' | 'JSON'
          description?: string | null
          is_public?: boolean
          created_at?: string
          updated_at?: string
        }
        Update: {
          category?: string
          key?: string
          value?: string
          data_type?: 'STRING' | 'INTEGER' | 'DECIMAL' | 'BOOLEAN' | 'JSON'
          description?: string | null
          is_public?: boolean
          updated_at?: string
        }
      }
      
      // Storage zones table
      storage_zones: {
        Row: {
          id: string
          code: string
          name: string
          address: string
          city: string
          postal_code: string | null
          location: any | null // Geography type
          capacity: number
          current_load: number
          area_sqm: number | null
          temperature_controlled: boolean
          min_temperature: number | null
          max_temperature: number | null
          security_level: 'LOW' | 'MEDIUM' | 'HIGH' | 'MAXIMUM'
          manager_id: string | null
          operating_hours: any | null // JSONB
          contact_phone: string | null
          status: 'ACTIVE' | 'INACTIVE' | 'MAINTENANCE'
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          code: string
          name: string
          address: string
          city: string
          postal_code?: string | null
          location?: any | null
          capacity: number
          current_load?: number
          area_sqm?: number | null
          temperature_controlled?: boolean
          min_temperature?: number | null
          max_temperature?: number | null
          security_level?: 'LOW' | 'MEDIUM' | 'HIGH' | 'MAXIMUM'
          manager_id?: string | null
          operating_hours?: any | null
          contact_phone?: string | null
          status?: 'ACTIVE' | 'INACTIVE' | 'MAINTENANCE'
          created_at?: string
          updated_at?: string
        }
        Update: {
          code?: string
          name?: string
          address?: string
          city?: string
          postal_code?: string | null
          location?: any | null
          capacity?: number
          current_load?: number
          area_sqm?: number | null
          temperature_controlled?: boolean
          min_temperature?: number | null
          max_temperature?: number | null
          security_level?: 'LOW' | 'MEDIUM' | 'HIGH' | 'MAXIMUM'
          manager_id?: string | null
          operating_hours?: any | null
          contact_phone?: string | null
          status?: 'ACTIVE' | 'INACTIVE' | 'MAINTENANCE'
          updated_at?: string
        }
      }
      
      // Packages table
      packages: {
        Row: {
          id: string
          tracking_number: string
          sender_id: string
          receiver_name: string
          receiver_phone: string
          receiver_address: string
          receiver_city: string
          package_type: string
          content_description: string
          weight: number
          total_price: number
          status: string
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          tracking_number: string
          sender_id: string
          receiver_name: string
          receiver_phone: string
          receiver_address: string
          receiver_city: string
          package_type: string
          content_description: string
          weight: number
          total_price: number
          status?: string
          created_at?: string
          updated_at?: string
        }
        Update: {
          tracking_number?: string
          sender_id?: string
          receiver_name?: string
          receiver_phone?: string
          receiver_address?: string
          receiver_city?: string
          package_type?: string
          content_description?: string
          weight?: number
          total_price?: number
          status?: string
          updated_at?: string
        }
      }
      
      // Notifications table
      notifications: {
        Row: {
          id: string
          user_id: string
          title: string
          message: string
          type: string
          priority: string
          is_read: boolean
          action_url: string | null
          expires_at: string | null
          sent_via: string
          created_at: string
        }
        Insert: {
          id?: string
          user_id: string
          title: string
          message: string
          type?: string
          priority?: string
          is_read?: boolean
          action_url?: string | null
          expires_at?: string | null
          sent_via?: string
          created_at?: string
        }
        Update: {
          user_id?: string
          title?: string
          message?: string
          type?: string
          priority?: string
          is_read?: boolean
          action_url?: string | null
          expires_at?: string | null
          sent_via?: string
        }
      }
      
      // Audit logs table
      audit_logs: {
        Row: {
          id: string
          user_id: string | null
          action: string
          entity_type: string
          entity_id: string
          old_values: any | null
          new_values: any | null
          ip_address: string | null
          user_agent: string | null
          session_id: string | null
          created_at: string
        }
        Insert: {
          id?: string
          user_id?: string | null
          action: string
          entity_type: string
          entity_id: string
          old_values?: any | null
          new_values?: any | null
          ip_address?: string | null
          user_agent?: string | null
          session_id?: string | null
          created_at?: string
        }
        Update: {
          user_id?: string | null
          action?: string
          entity_type?: string
          entity_id?: string
          old_values?: any | null
          new_values?: any | null
          ip_address?: string | null
          user_agent?: string | null
          session_id?: string | null
        }
      }
    }
    Views: {
      // Daily statistics view
      daily_statistics: {
        Row: {
          date: string
          total_packages: number
          delivered_packages: number
          cancelled_packages: number
          total_revenue: number
          avg_package_value: number
        }
      }
    }
    Functions: {
      generate_tracking_number: {
        Args: {}
        Returns: string
      }
    }
  }
}

// Re-export the clients for use in the app
export { supabase as default, supabaseAdmin }
