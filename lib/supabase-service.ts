import { supabase, supabaseAdmin } from './supabase'
import bcrypt from 'bcryptjs'

export class SupabaseService {
  // User operations
  static async createUser(userData: {
    email: string
    password: string
    fullName: string
    phone: string
    address: string
    city: string
    userType: 'CLIENT' | 'DRIVER' | 'ADMIN' | 'WAREHOUSE_MANAGER'
    postalCode?: string
    nationalId?: string
    profileImageUrl?: string
    dateOfBirth?: string
    gender?: 'MALE' | 'FEMALE'
    
    // Driver specific fields
    licenseNumber?: string
    licenseExpiry?: string
    licenseCategory?: string
    vehicleType?: string
    vehiclePlate?: string
    vehicleModel?: string
    vehicleYear?: number
    vehicleColor?: string
    bankAccount?: string
    rib?: string
    emergencyContact?: string
    emergencyPhone?: string
  }) {
    try {
      // Hash password
      const hashedPassword = await bcrypt.hash(userData.password, 12)
      
      // Insert user using service role (bypasses RLS)
      const { data, error } = await supabaseAdmin
        .from('users')
        .insert({
          email: userData.email,
          password_hash: hashedPassword,
          full_name: userData.fullName,
          phone: userData.phone,
          address: userData.address,
          city: userData.city,
          postal_code: userData.postalCode,
          national_id: userData.nationalId,
          user_type: userData.userType,
          profile_image_url: userData.profileImageUrl,
          date_of_birth: userData.dateOfBirth,
          gender: userData.gender,
          
          // Driver specific fields
          license_number: userData.licenseNumber,
          license_expiry: userData.licenseExpiry,
          license_category: userData.licenseCategory,
          vehicle_type: userData.vehicleType,
          vehicle_plate: userData.vehiclePlate,
          vehicle_model: userData.vehicleModel,
          vehicle_year: userData.vehicleYear,
          vehicle_color: userData.vehicleColor,
          bank_account: userData.bankAccount,
          rib: userData.rib,
          emergency_contact: userData.emergencyContact,
          emergency_phone: userData.emergencyPhone,
          
          status: 'PENDING',
          email_verified: false,
          phone_verified: false,
          two_factor_enabled: false,
          rating: 0.0,
          total_deliveries: 0,
          is_available: userData.userType === 'DRIVER' ? true : false
        })
        .select()
        .single()

      if (error) {
        console.error('User creation error:', error)
        throw new Error(error.message)
      }

      return { success: true, user: data }
    } catch (error: any) {
      console.error('Create user service error:', error)
      return { success: false, error: error.message }
    }
  }

  // Login user
  static async loginUser(email: string, password: string) {
    try {
      // Get user by email
      const { data: user, error } = await supabaseAdmin
        .from('users')
        .select('*')
        .eq('email', email)
        .single()

      if (error || !user) {
        return { success: false, error: 'بيانات المستخدم غير صحيحة' }
      }

      // Check if user is active
      if (user.status !== 'ACTIVE') {
        return { success: false, error: 'الحساب غير مفعل' }
      }

      // Verify password
      const passwordMatch = bcrypt.compareSync(password, user.password_hash)
      if (!passwordMatch) {
        return { success: false, error: 'كلمة المرور غير صحيحة' }
      }

      // Update last login
      await supabaseAdmin
        .from('users')
        .update({ last_login: new Date().toISOString() })
        .eq('id', user.id)

      // Remove password from response
      const { password_hash, ...userWithoutPassword } = user

      return { success: true, user: userWithoutPassword }
    } catch (error: any) {
      console.error('Login service error:', error)
      return { success: false, error: 'حدث خطأ أثناء تسجيل الدخول' }
    }
  }

  // Get user by ID
  static async getUserById(userId: string) {
    try {
      const { data: user, error } = await supabaseAdmin
        .from('users')
        .select('*')
        .eq('id', userId)
        .single()

      if (error) {
        throw new Error(error.message)
      }

      // Remove password from response
      const { password_hash, ...userWithoutPassword } = user
      return { success: true, user: userWithoutPassword }
    } catch (error: any) {
      return { success: false, error: error.message }
    }
  }

  // Package operations
  static async createPackage(packageData: {
    senderId: string
    senderCompanyId?: string
    receiverName: string
    receiverPhone: string
    receiverEmail?: string
    receiverAddress: string
    receiverCity: string
    receiverPostalCode?: string
    packageCategoryId?: string
    packageType: string
    contentDescription: string
    weight: number
    length?: number
    width?: number
    height?: number
    declaredValue?: number
    insuranceValue?: number
    pickupAddress: string
    pickupCity: string
    pickupPostalCode?: string
    pickupDate: string
    pickupTimeSlot?: string
    estimatedDelivery?: string
    deliveryTimeSlot?: string
    specialInstructions?: string
    fragile?: boolean
    signatureRequired?: boolean
    idVerificationRequired?: boolean
    photoProofRequired?: boolean
    basePrice: number
    weightPrice?: number
    distancePrice?: number
    specialHandlingPrice?: number
    insurancePrice?: number
    totalPrice: number
    paymentMethod?: 'CASH' | 'CARD' | 'TRANSFER' | 'CREDIT'
    codAmount?: number
    priority?: 'LOW' | 'NORMAL' | 'HIGH' | 'URGENT'
    serviceType?: 'STANDARD' | 'EXPRESS' | 'SAME_DAY' | 'NEXT_DAY'
  }) {
    try {
      // Generate tracking number
      const { data: trackingNumber, error: trackingError } = await supabaseAdmin
        .rpc('generate_tracking_number')

      if (trackingError) {
        throw new Error('فشل في إنشاء رقم التتبع')
      }

      const { data, error } = await supabaseAdmin
        .from('packages')
        .insert({
          tracking_number: trackingNumber,
          sender_id: packageData.senderId,
          sender_company_id: packageData.senderCompanyId,
          receiver_name: packageData.receiverName,
          receiver_phone: packageData.receiverPhone,
          receiver_email: packageData.receiverEmail,
          receiver_address: packageData.receiverAddress,
          receiver_city: packageData.receiverCity,
          receiver_postal_code: packageData.receiverPostalCode,
          package_category_id: packageData.packageCategoryId,
          package_type: packageData.packageType,
          content_description: packageData.contentDescription,
          weight: packageData.weight,
          length: packageData.length,
          width: packageData.width,
          height: packageData.height,
          declared_value: packageData.declaredValue,
          insurance_value: packageData.insuranceValue,
          pickup_address: packageData.pickupAddress,
          pickup_city: packageData.pickupCity,
          pickup_postal_code: packageData.pickupPostalCode,
          pickup_date: packageData.pickupDate,
          pickup_time_slot: packageData.pickupTimeSlot,
          estimated_delivery: packageData.estimatedDelivery,
          delivery_time_slot: packageData.deliveryTimeSlot,
          special_instructions: packageData.specialInstructions,
          fragile: packageData.fragile || false,
          signature_required: packageData.signatureRequired || false,
          id_verification_required: packageData.idVerificationRequired || false,
          photo_proof_required: packageData.photoProofRequired !== false,
          base_price: packageData.basePrice,
          weight_price: packageData.weightPrice || 0,
          distance_price: packageData.distancePrice || 0,
          special_handling_price: packageData.specialHandlingPrice || 0,
          insurance_price: packageData.insurancePrice || 0,
          total_price: packageData.totalPrice,
          payment_method: packageData.paymentMethod || 'CASH',
          cod_amount: packageData.codAmount || 0,
          priority: packageData.priority || 'NORMAL',
          service_type: packageData.serviceType || 'STANDARD'
        })
        .select()
        .single()

      if (error) {
        throw new Error(error.message)
      }

      // Create status history entry
      await this.createPackageStatusHistory({
        packageId: data.id,
        status: 'PENDING',
        location: packageData.pickupCity,
        notes: 'تم إنشاء الطرد',
        userId: packageData.senderId
      })

      return { success: true, package: data }
    } catch (error: any) {
      console.error('Create package error:', error)
      return { success: false, error: error.message }
    }
  }

  // Package status history
  static async createPackageStatusHistory(historyData: {
    packageId: string
    status: string
    location?: string
    notes?: string
    userId?: string
  }) {
    try {
      const { data, error } = await supabaseAdmin
        .from('package_status_history')
        .insert({
          package_id: historyData.packageId,
          status: historyData.status,
          location: historyData.location,
          notes: historyData.notes,
          user_id: historyData.userId
        })
        .select()
        .single()

      if (error) {
        throw new Error(error.message)
      }

      return { success: true, history: data }
    } catch (error: any) {
      return { success: false, error: error.message }
    }
  }

  // Get packages for user
  static async getUserPackages(userId: string, userType: string) {
    try {
      let query = supabaseAdmin
        .from('packages')
        .select(`
          *,
          package_categories (name, name_ar),
          storage_zones (name, code),
          users!packages_driver_id_fkey (full_name, phone)
        `)

      if (userType === 'CLIENT') {
        query = query.eq('sender_id', userId)
      } else if (userType === 'DRIVER') {
        query = query.eq('driver_id', userId)
      }

      const { data, error } = await query.order('created_at', { ascending: false })

      if (error) {
        throw new Error(error.message)
      }

      return { success: true, packages: data }
    } catch (error: any) {
      return { success: false, error: error.message }
    }
  }

  // Storage zones
  static async getStorageZones() {
    try {
      const { data, error } = await supabaseAdmin
        .from('storage_zones')
        .select('*')
        .eq('status', 'ACTIVE')
        .order('name')

      if (error) {
        throw new Error(error.message)
      }

      return { success: true, zones: data }
    } catch (error: any) {
      return { success: false, error: error.message }
    }
  }

  // Package categories
  static async getPackageCategories() {
    try {
      const { data, error } = await supabaseAdmin
        .from('package_categories')
        .select('*')
        .order('name')

      if (error) {
        throw new Error(error.message)
      }

      return { success: true, categories: data }
    } catch (error: any) {
      return { success: false, error: error.message }
    }
  }

  // Notifications
  static async createNotification(notificationData: {
    userId: string
    title: string
    message: string
    type?: 'INFO' | 'WARNING' | 'ERROR' | 'SUCCESS' | 'DELIVERY_UPDATE' | 'PAYMENT' | 'PROMOTION'
    priority?: 'LOW' | 'MEDIUM' | 'HIGH'
    actionUrl?: string
    expiresAt?: string
    sentVia?: 'APP' | 'EMAIL' | 'SMS' | 'PUSH'
  }) {
    try {
      const { data, error } = await supabaseAdmin
        .from('notifications')
        .insert({
          user_id: notificationData.userId,
          title: notificationData.title,
          message: notificationData.message,
          type: notificationData.type || 'INFO',
          priority: notificationData.priority || 'MEDIUM',
          action_url: notificationData.actionUrl,
          expires_at: notificationData.expiresAt,
          sent_via: notificationData.sentVia || 'APP'
        })
        .select()
        .single()

      if (error) {
        throw new Error(error.message)
      }

      return { success: true, notification: data }
    } catch (error: any) {
      return { success: false, error: error.message }
    }
  }

  // Get user notifications
  static async getUserNotifications(userId: string, limit = 20) {
    try {
      const { data, error } = await supabaseAdmin
        .from('notifications')
        .select('*')
        .eq('user_id', userId)
        .order('created_at', { ascending: false })
        .limit(limit)

      if (error) {
        throw new Error(error.message)
      }

      return { success: true, notifications: data }
    } catch (error: any) {
      return { success: false, error: error.message }
    }
  }

  // Mark notification as read
  static async markNotificationAsRead(notificationId: string) {
    try {
      const { data, error } = await supabaseAdmin
        .from('notifications')
        .update({ is_read: true })
        .eq('id', notificationId)
        .select()
        .single()

      if (error) {
        throw new Error(error.message)
      }

      return { success: true, notification: data }
    } catch (error: any) {
      return { success: false, error: error.message }
    }
  }

  // System settings
  static async getSystemSettings(category?: string, isPublic?: boolean) {
    try {
      let query = supabaseAdmin.from('system_settings').select('*')

      if (category) {
        query = query.eq('category', category)
      }

      if (isPublic !== undefined) {
        query = query.eq('is_public', isPublic)
      }

      const { data, error } = await query.order('category').order('key')

      if (error) {
        throw new Error(error.message)
      }

      return { success: true, settings: data }
    } catch (error: any) {
      return { success: false, error: error.message }
    }
  }

  // Update system setting
  static async updateSystemSetting(category: string, key: string, value: string) {
    try {
      const { data, error } = await supabaseAdmin
        .from('system_settings')
        .update({ 
          value,
          updated_at: new Date().toISOString()
        })
        .eq('category', category)
        .eq('key', key)
        .select()
        .single()

      if (error) {
        throw new Error(error.message)
      }

      return { success: true, setting: data }
    } catch (error: any) {
      return { success: false, error: error.message }
    }
  }

  // Audit logging
  static async createAuditLog(auditData: {
    userId?: string
    action: string
    entityType: string
    entityId: string
    oldValues?: any
    newValues?: any
    ipAddress?: string
    userAgent?: string
    sessionId?: string
  }) {
    try {
      const { data, error } = await supabaseAdmin
        .from('audit_logs')
        .insert({
          user_id: auditData.userId,
          action: auditData.action,
          entity_type: auditData.entityType,
          entity_id: auditData.entityId,
          old_values: auditData.oldValues,
          new_values: auditData.newValues,
          ip_address: auditData.ipAddress,
          user_agent: auditData.userAgent,
          session_id: auditData.sessionId
        })
        .select()
        .single()

      if (error) {
        throw new Error(error.message)
      }

      return { success: true, log: data }
    } catch (error: any) {
      return { success: false, error: error.message }
    }
  }

  // Get package by tracking number
  static async getPackageByTrackingNumber(trackingNumber: string) {
    try {
      const { data, error } = await supabaseAdmin
        .from('packages')
        .select(`
          *,
          package_categories (name, name_ar),
          storage_zones (name, code, address, city),
          users!packages_sender_id_fkey (full_name, phone, email),
          users!packages_driver_id_fkey (full_name, phone),
          package_status_history (
            status,
            location,
            notes,
            created_at,
            users (full_name)
          )
        `)
        .eq('tracking_number', trackingNumber)
        .single()

      if (error) {
        throw new Error(error.message)
      }

      return { success: true, package: data }
    } catch (error: any) {
      return { success: false, error: error.message }
    }
  }

  // Update package status
  static async updatePackageStatus(packageId: string, status: string, userId?: string, notes?: string, location?: string) {
    try {
      // Update package status
      const { data: packageData, error: packageError } = await supabaseAdmin
        .from('packages')
        .update({ 
          status,
          updated_at: new Date().toISOString()
        })
        .eq('id', packageId)
        .select()
        .single()

      if (packageError) {
        throw new Error(packageError.message)
      }

      // Create status history entry
      await this.createPackageStatusHistory({
        packageId,
        status,
        location,
        notes,
        userId
      })

      return { success: true, package: packageData }
    } catch (error: any) {
      return { success: false, error: error.message }
    }
  }

  // Get statistics
  static async getStatistics() {
    try {
      const { data: stats, error } = await supabaseAdmin
        .from('daily_statistics')
        .select('*')
        .limit(30)

      if (error) {
        throw new Error(error.message)
      }

      return { success: true, statistics: stats }
    } catch (error: any) {
      return { success: false, error: error.message }
    }
  }

  // Get all users (for debugging)
  static async getAllUsers() {
    try {
      const { data: users, error } = await supabaseAdmin
        .from('users')
        .select('id, email, full_name, user_type, status, created_at')

      if (error) {
        throw new Error(error.message)
      }

      return users
    } catch (error: any) {
      throw new Error(error.message)
    }
  }

  // Get user with password (for debugging)
  static async getUserWithPassword(email: string) {
    try {
      const { data: user, error } = await supabaseAdmin
        .from('users')
        .select('id, email, password_hash, user_type, status')
        .eq('email', email)
        .single()

      if (error || !user) {
        return null
      }

      return user
    } catch (error: any) {
      return null
    }
  }
}
