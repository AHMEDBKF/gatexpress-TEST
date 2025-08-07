import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

// Server-side client with service role key (for admin operations)
export const supabaseAdmin = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
)

// Updated Database types to match the new schema
export interface Database {
  public: {
    Tables: {
      users: {
        Row: {
          id: string
          email: string
          full_name: string
          phone: string
          address: string
          city: string
          user_type: 'CLIENT' | 'DRIVER' | 'ADMIN'
          status: 'ACTIVE' | 'INACTIVE' | 'PENDING'
          created_at: string
          updated_at: string
          last_login: string | null
          // Driver specific fields
          license_number: string | null
          license_expiry: string | null
          vehicle_type: string | null
          vehicle_plate: string | null
          vehicle_model: string | null
          vehicle_year: number | null
          bank_account: string | null
          emergency_contact: string | null
          emergency_phone: string | null
        }
        Insert: {
          id?: string
          email: string
          full_name: string
          phone: string
          address: string
          city: string
          user_type: 'CLIENT' | 'DRIVER' | 'ADMIN'
          status?: 'ACTIVE' | 'INACTIVE' | 'PENDING'
          created_at?: string
          updated_at?: string
          last_login?: string | null
          license_number?: string | null
          license_expiry?: string | null
          vehicle_type?: string | null
          vehicle_plate?: string | null
          vehicle_model?: string | null
          vehicle_year?: number | null
          bank_account?: string | null
          emergency_contact?: string | null
          emergency_phone?: string | null
        }
        Update: {
          id?: string
          email?: string
          full_name?: string
          phone?: string
          address?: string
          city?: string
          user_type?: 'CLIENT' | 'DRIVER' | 'ADMIN'
          status?: 'ACTIVE' | 'INACTIVE' | 'PENDING'
          created_at?: string
          updated_at?: string
          last_login?: string | null
          license_number?: string | null
          license_expiry?: string | null
          vehicle_type?: string | null
          vehicle_plate?: string | null
          vehicle_model?: string | null
          vehicle_year?: number | null
          bank_account?: string | null
          emergency_contact?: string | null
          emergency_phone?: string | null
        }
      }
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
          weight: number
          dimensions: string
          pickup_address: string
          pickup_city: string
          pickup_date: string
          delivery_date: string | null
          status: 'PENDING' | 'PICKED_UP' | 'IN_TRANSIT' | 'DELIVERED' | 'CANCELLED'
          driver_id: string | null
          storage_zone_id: string | null
          special_instructions: string | null
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          tracking_number?: string
          sender_id: string
          receiver_name: string
          receiver_phone: string
          receiver_address: string
          receiver_city: string
          package_type: string
          weight: number
          dimensions: string
          pickup_address: string
          pickup_city: string
          pickup_date: string
          delivery_date?: string | null
          status?: 'PENDING' | 'PICKED_UP' | 'IN_TRANSIT' | 'DELIVERED' | 'CANCELLED'
          driver_id?: string | null
          storage_zone_id?: string | null
          special_instructions?: string | null
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          tracking_number?: string
          sender_id?: string
          receiver_name?: string
          receiver_phone?: string
          receiver_address?: string
          receiver_city?: string
          package_type?: string
          weight?: number
          dimensions?: string
          pickup_address?: string
          pickup_city?: string
          pickup_date?: string
          delivery_date?: string | null
          status?: 'PENDING' | 'PICKED_UP' | 'IN_TRANSIT' | 'DELIVERED' | 'CANCELLED'
          driver_id?: string | null
          storage_zone_id?: string | null
          special_instructions?: string | null
          created_at?: string
          updated_at?: string
        }
      }
      storage_zones: {
        Row: {
          id: string
          name: string
          location: string
          capacity: number
          current_load: number
          temperature_controlled: boolean
          security_level: 'LOW' | 'MEDIUM' | 'HIGH'
          manager_id: string | null
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          name: string
          location: string
          capacity: number
          current_load?: number
          temperature_controlled?: boolean
          security_level?: 'LOW' | 'MEDIUM' | 'HIGH'
          manager_id?: string | null
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          name?: string
          location?: string
          capacity?: number
          current_load?: number
          temperature_controlled?: boolean
          security_level?: 'LOW' | 'MEDIUM' | 'HIGH'
          manager_id?: string | null
          created_at?: string
          updated_at?: string
        }
      }
      deliveries: {
        Row: {
          id: string
          package_id: string
          driver_id: string
          estimated_delivery: string
          actual_delivery: string | null
          delivery_proof: string | null
          delivery_notes: string | null
          status: 'ASSIGNED' | 'IN_PROGRESS' | 'COMPLETED' | 'FAILED'
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          package_id: string
          driver_id: string
          estimated_delivery: string
          actual_delivery?: string | null
          delivery_proof?: string | null
          delivery_notes?: string | null
          status?: 'ASSIGNED' | 'IN_PROGRESS' | 'COMPLETED' | 'FAILED'
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          package_id?: string
          driver_id?: string
          estimated_delivery?: string
          actual_delivery?: string | null
          delivery_proof?: string | null
          delivery_notes?: string | null
          status?: 'ASSIGNED' | 'IN_PROGRESS' | 'COMPLETED' | 'FAILED'
          created_at?: string
          updated_at?: string
        }
      }
      notifications: {
        Row: {
          id: string
          user_id: string
          title: string
          message: string
          type: 'INFO' | 'WARNING' | 'ERROR' | 'SUCCESS'
          is_read: boolean
          created_at: string
        }
        Insert: {
          id?: string
          user_id: string
          title: string
          message: string
          type?: 'INFO' | 'WARNING' | 'ERROR' | 'SUCCESS'
          is_read?: boolean
          created_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          title?: string
          message?: string
          type?: 'INFO' | 'WARNING' | 'ERROR' | 'SUCCESS'
          is_read?: boolean
          created_at?: string
        }
      }
      audit_logs: {
        Row: {
          id: string
          user_id: string
          action: string
          entity_type: string
          entity_id: string
          old_values: string | null
          new_values: string | null
          ip_address: string | null
          user_agent: string | null
          created_at: string
        }
        Insert: {
          id?: string
          user_id: string
          action: string
          entity_type: string
          entity_id: string
          old_values?: string | null
          new_values?: string | null
          ip_address?: string | null
          user_agent?: string | null
          created_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          action?: string
          entity_type?: string
          entity_id?: string
          old_values?: string | null
          new_values?: string | null
          ip_address?: string | null
          user_agent?: string | null
          created_at?: string
        }
      }
      system_settings: {
        Row: {
          id: string
          key: string
          value: string
          description: string | null
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          key: string
          value: string
          description?: string | null
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          key?: string
          value?: string
          description?: string | null
          created_at?: string
          updated_at?: string
        }
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      [_ in never]: never
    }
    Enums: {
      [_ in never]: never
    }
  }
}
