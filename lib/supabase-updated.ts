import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

// Server-side client with service role key (for admin operations)
export const supabaseAdmin = createClient(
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
      
      // Companies table
      companies: {
        Row: {
          id: string
          name: string
          trade_register: string | null
          tax_id: string | null
          industry: string | null
          address: string
          city: string
          postal_code: string | null
          phone: string
          email: string | null
          website: string | null
          contact_person: string | null
          contact_phone: string | null
          credit_limit: number
          payment_terms: number
          discount_rate: number
          status: 'ACTIVE' | 'INACTIVE' | 'SUSPENDED'
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          name: string
          trade_register?: string | null
          tax_id?: string | null
          industry?: string | null
          address: string
          city: string
          postal_code?: string | null
          phone: string
          email?: string | null
          website?: string | null
          contact_person?: string | null
          contact_phone?: string | null
          credit_limit?: number
          payment_terms?: number
          discount_rate?: number
          status?: 'ACTIVE' | 'INACTIVE' | 'SUSPENDED'
          created_at?: string
          updated_at?: string
        }
        Update: {
          name?: string
          trade_register?: string | null
          tax_id?: string | null
          industry?: string | null
          address?: string
          city?: string
          postal_code?: string | null
          phone?: string
          email?: string | null
          website?: string | null
          contact_person?: string | null
          contact_phone?: string | null
          credit_limit?: number
          payment_terms?: number
          discount_rate?: number
          status?: 'ACTIVE' | 'INACTIVE' | 'SUSPENDED'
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
      
      // Package categories table
      package_categories: {
        Row: {
          id: string
          name: string
          name_ar: string
          description: string | null
          base_price: number
          price_per_kg: number
          max_weight: number | null
          max_dimensions: string | null
          special_handling: boolean
          fragile: boolean
          hazardous: boolean
          temperature_sensitive: boolean
          icon_url: string | null
          created_at: string
        }
        Insert: {
          id?: string
          name: string
          name_ar: string
          description?: string | null
          base_price: number
          price_per_kg: number
          max_weight?: number | null
          max_dimensions?: string | null
          special_handling?: boolean
          fragile?: boolean
          hazardous?: boolean
          temperature_sensitive?: boolean
          icon_url?: string | null
          created_at?: string
        }
        Update: {
          name?: string
          name_ar?: string
          description?: string | null
          base_price?: number
          price_per_kg?: number
          max_weight?: number | null
          max_dimensions?: string | null
          special_handling?: boolean
          fragile?: boolean
          hazardous?: boolean
          temperature_sensitive?: boolean
          icon_url?: string | null
        }
      }
      
      // Packages table with comprehensive fields
      packages: {
        Row: {
          id: string
          tracking_number: string
          
          // Sender information
          sender_id: string
          sender_company_id: string | null
          
          // Receiver information
          receiver_name: string
          receiver_phone: string
          receiver_email: string | null
          receiver_address: string
          receiver_city: string
          receiver_postal_code: string | null
          receiver_location: any | null // Geography type
          
          // Package details
          package_category_id: string | null
          package_type: string
          content_description: string
          weight: number
          length: number | null
          width: number | null
          height: number | null
          volume: number | null
          declared_value: number | null
          insurance_value: number | null
          
          // Pickup information
          pickup_address: string
          pickup_city: string
          pickup_postal_code: string | null
          pickup_location: any | null // Geography type
          pickup_date: string
          pickup_time_slot: string | null
          
          // Delivery information
          delivery_date: string | null
          estimated_delivery: string | null
          delivery_time_slot: string | null
          
          // Status and tracking
          status: 'PENDING' | 'CONFIRMED' | 'PICKED_UP' | 'IN_WAREHOUSE' | 'IN_TRANSIT' | 'OUT_FOR_DELIVERY' | 'DELIVERED' | 'CANCELLED' | 'RETURNED' | 'LOST' | 'DAMAGED'
          driver_id: string | null
          storage_zone_id: string | null
          
          // Special requirements
          special_instructions: string | null
          fragile: boolean
          signature_required: boolean
          id_verification_required: boolean
          photo_proof_required: boolean
          
          // Pricing
          base_price: number
          weight_price: number
          distance_price: number
          special_handling_price: number
          insurance_price: number
          total_price: number
          currency: string
          
          // Payment
          payment_method: 'CASH' | 'CARD' | 'TRANSFER' | 'CREDIT'
          payment_status: 'PENDING' | 'PAID' | 'REFUNDED' | 'CANCELLED'
          cod_amount: number
          
          // Metadata
          priority: 'LOW' | 'NORMAL' | 'HIGH' | 'URGENT'
          service_type: 'STANDARD' | 'EXPRESS' | 'SAME_DAY' | 'NEXT_DAY'
          
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          tracking_number: string
          
          // Sender information
          sender_id: string
          sender_company_id?: string | null
          
          // Receiver information
          receiver_name: string
          receiver_phone: string
          receiver_email?: string | null
          receiver_address: string
          receiver_city: string
          receiver_postal_code?: string | null
          receiver_location?: any | null
          
          // Package details
          package_category_id?: string | null
          package_type: string
          content_description: string
          weight: number
          length?: number | null
          width?: number | null
          height?: number | null
          volume?: number | null
          declared_value?: number | null
          insurance_value?: number | null
          
          // Pickup information
          pickup_address: string
          pickup_city: string
          pickup_postal_code?: string | null
          pickup_location?: any | null
          pickup_date: string
          pickup_time_slot?: string | null
          
          // Delivery information
          delivery_date?: string | null
          estimated_delivery?: string | null
          delivery_time_slot?: string | null
          
          // Status and tracking
          status?: 'PENDING' | 'CONFIRMED' | 'PICKED_UP' | 'IN_WAREHOUSE' | 'IN_TRANSIT' | 'OUT_FOR_DELIVERY' | 'DELIVERED' | 'CANCELLED' | 'RETURNED' | 'LOST' | 'DAMAGED'
          driver_id?: string | null
          storage_zone_id?: string | null
          
          // Special requirements
          special_instructions?: string | null
          fragile?: boolean
          signature_required?: boolean
          id_verification_required?: boolean
          photo_proof_required?: boolean
          
          // Pricing
          base_price: number
          weight_price?: number
          distance_price?: number
          special_handling_price?: number
          insurance_price?: number
          total_price: number
          currency?: string
          
          // Payment
          payment_method?: 'CASH' | 'CARD' | 'TRANSFER' | 'CREDIT'
          payment_status?: 'PENDING' | 'PAID' | 'REFUNDED' | 'CANCELLED'
          cod_amount?: number
          
          // Metadata
          priority?: 'LOW' | 'NORMAL' | 'HIGH' | 'URGENT'
          service_type?: 'STANDARD' | 'EXPRESS' | 'SAME_DAY' | 'NEXT_DAY'
          
          created_at?: string
          updated_at?: string
        }
        Update: {
          tracking_number?: string
          
          // Sender information
          sender_id?: string
          sender_company_id?: string | null
          
          // Receiver information
          receiver_name?: string
          receiver_phone?: string
          receiver_email?: string | null
          receiver_address?: string
          receiver_city?: string
          receiver_postal_code?: string | null
          receiver_location?: any | null
          
          // Package details
          package_category_id?: string | null
          package_type?: string
          content_description?: string
          weight?: number
          length?: number | null
          width?: number | null
          height?: number | null
          volume?: number | null
          declared_value?: number | null
          insurance_value?: number | null
          
          // Pickup information
          pickup_address?: string
          pickup_city?: string
          pickup_postal_code?: string | null
          pickup_location?: any | null
          pickup_date?: string
          pickup_time_slot?: string | null
          
          // Delivery information
          delivery_date?: string | null
          estimated_delivery?: string | null
          delivery_time_slot?: string | null
          
          // Status and tracking
          status?: 'PENDING' | 'CONFIRMED' | 'PICKED_UP' | 'IN_WAREHOUSE' | 'IN_TRANSIT' | 'OUT_FOR_DELIVERY' | 'DELIVERED' | 'CANCELLED' | 'RETURNED' | 'LOST' | 'DAMAGED'
          driver_id?: string | null
          storage_zone_id?: string | null
          
          // Special requirements
          special_instructions?: string | null
          fragile?: boolean
          signature_required?: boolean
          id_verification_required?: boolean
          photo_proof_required?: boolean
          
          // Pricing
          base_price?: number
          weight_price?: number
          distance_price?: number
          special_handling_price?: number
          insurance_price?: number
          total_price?: number
          currency?: string
          
          // Payment
          payment_method?: 'CASH' | 'CARD' | 'TRANSFER' | 'CREDIT'
          payment_status?: 'PENDING' | 'PAID' | 'REFUNDED' | 'CANCELLED'
          cod_amount?: number
          
          // Metadata
          priority?: 'LOW' | 'NORMAL' | 'HIGH' | 'URGENT'
          service_type?: 'STANDARD' | 'EXPRESS' | 'SAME_DAY' | 'NEXT_DAY'
          
          updated_at?: string
        }
      }
      
      // Delivery routes table
      delivery_routes: {
        Row: {
          id: string
          name: string
          driver_id: string
          vehicle_plate: string | null
          route_date: string
          start_time: string | null
          end_time: string | null
          start_location: any | null // Geography type
          end_location: any | null // Geography type
          total_distance: number | null
          estimated_duration: number | null
          actual_duration: number | null
          status: 'PLANNED' | 'IN_PROGRESS' | 'COMPLETED' | 'CANCELLED'
          notes: string | null
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          name: string
          driver_id: string
          vehicle_plate?: string | null
          route_date: string
          start_time?: string | null
          end_time?: string | null
          start_location?: any | null
          end_location?: any | null
          total_distance?: number | null
          estimated_duration?: number | null
          actual_duration?: number | null
          status?: 'PLANNED' | 'IN_PROGRESS' | 'COMPLETED' | 'CANCELLED'
          notes?: string | null
          created_at?: string
          updated_at?: string
        }
        Update: {
          name?: string
          driver_id?: string
          vehicle_plate?: string | null
          route_date?: string
          start_time?: string | null
          end_time?: string | null
          start_location?: any | null
          end_location?: any | null
          total_distance?: number | null
          estimated_duration?: number | null
          actual_duration?: number | null
          status?: 'PLANNED' | 'IN_PROGRESS' | 'COMPLETED' | 'CANCELLED'
          notes?: string | null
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
          type: 'INFO' | 'WARNING' | 'ERROR' | 'SUCCESS' | 'DELIVERY_UPDATE' | 'PAYMENT' | 'PROMOTION'
          priority: 'LOW' | 'MEDIUM' | 'HIGH'
          is_read: boolean
          action_url: string | null
          expires_at: string | null
          sent_via: 'APP' | 'EMAIL' | 'SMS' | 'PUSH'
          created_at: string
        }
        Insert: {
          id?: string
          user_id: string
          title: string
          message: string
          type?: 'INFO' | 'WARNING' | 'ERROR' | 'SUCCESS' | 'DELIVERY_UPDATE' | 'PAYMENT' | 'PROMOTION'
          priority?: 'LOW' | 'MEDIUM' | 'HIGH'
          is_read?: boolean
          action_url?: string | null
          expires_at?: string | null
          sent_via?: 'APP' | 'EMAIL' | 'SMS' | 'PUSH'
          created_at?: string
        }
        Update: {
          user_id?: string
          title?: string
          message?: string
          type?: 'INFO' | 'WARNING' | 'ERROR' | 'SUCCESS' | 'DELIVERY_UPDATE' | 'PAYMENT' | 'PROMOTION'
          priority?: 'LOW' | 'MEDIUM' | 'HIGH'
          is_read?: boolean
          action_url?: string | null
          expires_at?: string | null
          sent_via?: 'APP' | 'EMAIL' | 'SMS' | 'PUSH'
        }
      }
      
      // Payment transactions table
      payment_transactions: {
        Row: {
          id: string
          transaction_number: string
          package_id: string | null
          user_id: string
          company_id: string | null
          amount: number
          currency: string
          transaction_type: 'PAYMENT' | 'REFUND' | 'COD' | 'CREDIT'
          payment_method: 'CASH' | 'CARD' | 'BANK_TRANSFER' | 'MOBILE_PAYMENT' | 'CREDIT'
          status: 'PENDING' | 'PROCESSING' | 'COMPLETED' | 'FAILED' | 'CANCELLED' | 'REFUNDED'
          gateway_name: string | null
          gateway_transaction_id: string | null
          gateway_response: any | null // JSONB
          reference_number: string | null
          description: string | null
          notes: string | null
          processed_at: string | null
          created_at: string
        }
        Insert: {
          id?: string
          transaction_number: string
          package_id?: string | null
          user_id: string
          company_id?: string | null
          amount: number
          currency?: string
          transaction_type: 'PAYMENT' | 'REFUND' | 'COD' | 'CREDIT'
          payment_method: 'CASH' | 'CARD' | 'BANK_TRANSFER' | 'MOBILE_PAYMENT' | 'CREDIT'
          status?: 'PENDING' | 'PROCESSING' | 'COMPLETED' | 'FAILED' | 'CANCELLED' | 'REFUNDED'
          gateway_name?: string | null
          gateway_transaction_id?: string | null
          gateway_response?: any | null
          reference_number?: string | null
          description?: string | null
          notes?: string | null
          processed_at?: string | null
          created_at?: string
        }
        Update: {
          transaction_number?: string
          package_id?: string | null
          user_id?: string
          company_id?: string | null
          amount?: number
          currency?: string
          transaction_type?: 'PAYMENT' | 'REFUND' | 'COD' | 'CREDIT'
          payment_method?: 'CASH' | 'CARD' | 'BANK_TRANSFER' | 'MOBILE_PAYMENT' | 'CREDIT'
          status?: 'PENDING' | 'PROCESSING' | 'COMPLETED' | 'FAILED' | 'CANCELLED' | 'REFUNDED'
          gateway_name?: string | null
          gateway_transaction_id?: string | null
          gateway_response?: any | null
          reference_number?: string | null
          description?: string | null
          notes?: string | null
          processed_at?: string | null
        }
      }
      
      // Customer feedback table
      customer_feedback: {
        Row: {
          id: string
          package_id: string
          user_id: string
          driver_id: string | null
          rating: number
          service_rating: number | null
          delivery_speed_rating: number | null
          packaging_rating: number | null
          comments: string | null
          would_recommend: boolean | null
          created_at: string
        }
        Insert: {
          id?: string
          package_id: string
          user_id: string
          driver_id?: string | null
          rating: number
          service_rating?: number | null
          delivery_speed_rating?: number | null
          packaging_rating?: number | null
          comments?: string | null
          would_recommend?: boolean | null
          created_at?: string
        }
        Update: {
          package_id?: string
          user_id?: string
          driver_id?: string | null
          rating?: number
          service_rating?: number | null
          delivery_speed_rating?: number | null
          packaging_rating?: number | null
          comments?: string | null
          would_recommend?: boolean | null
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
      
      // Audit logs table
      audit_logs: {
        Row: {
          id: string
          user_id: string | null
          action: string
          entity_type: string
          entity_id: string
          old_values: any | null // JSONB
          new_values: any | null // JSONB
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
      // Active packages view
      active_packages: {
        Row: {
          // This will include all package fields plus joined data
          [key: string]: any
        }
      }
      
      // Driver performance view
      driver_performance: {
        Row: {
          id: string
          full_name: string
          phone: string
          rating: number
          total_deliveries: number
          current_packages: number
          delivered_packages: number
          in_transit_packages: number
          avg_customer_rating: number | null
        }
      }
      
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
