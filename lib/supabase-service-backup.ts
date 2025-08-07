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
    userType: 'CLIENT' | 'DRIVER' | 'ADMIN'
    // Driver specific fields
    licenseNumber?: string
    licenseExpiry?: string
    vehicleType?: string
    vehiclePlate?: string
    vehicleModel?: string
    vehicleYear?: number
    bankAccount?: string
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
          user_type: userData.userType,
          license_number: userData.licenseNumber,
          license_expiry: userData.licenseExpiry,
          vehicle_type: userData.vehicleType,
          vehicle_plate: userData.vehiclePlate,
          vehicle_model: userData.vehicleModel,
          vehicle_year: userData.vehicleYear,
          bank_account: userData.bankAccount,
          emergency_contact: userData.emergencyContact,
          emergency_phone: userData.emergencyPhone,
        })
        .select()
        .single()

      if (error) throw error
      return { success: true, user: data }
    } catch (error: any) {
      console.error('Create user error:', error)
      if (error.code === '23505') {
        return { success: false, message: 'البريد الإلكتروني مستخدم بالفعل' }
      }
      return { success: false, message: 'فشل في إنشاء الحساب' }
    }
  }

  static async authenticateUser(email: string, password: string) {
    try {
      // Get user by email using service role
      const { data: user, error } = await supabaseAdmin
        .from('users')
        .select('*')
        .eq('email', email)
        .single()

      if (error || !user) {
        return { success: false, message: 'بيانات الدخول غير صحيحة' }
      }

      // Verify password
      const isValidPassword = await bcrypt.compare(password, user.password_hash)
      if (!isValidPassword) {
        return { success: false, message: 'بيانات الدخول غير صحيحة' }
      }

      // Update last login
      await supabaseAdmin
        .from('users')
        .update({ last_login: new Date().toISOString() })
        .eq('id', user.id)

      // Remove password hash from response
      const { password_hash, ...userWithoutPassword } = user
      return { success: true, user: userWithoutPassword }
    } catch (error) {
      console.error('Authentication error:', error)
      return { success: false, message: 'فشل في تسجيل الدخول' }
    }
  }

  static async getUserById(userId: string) {
    try {
      const { data, error } = await supabaseAdmin
        .from('users')
        .select('*')
        .eq('id', userId)
        .single()

      if (error) throw error
      
      // Remove password hash
      const { password_hash, ...userWithoutPassword } = data
      return { success: true, user: userWithoutPassword }
    } catch (error) {
      console.error('Get user error:', error)
      return { success: false, message: 'فشل في جلب بيانات المستخدم' }
    }
  }

  static async updateUser(userId: string, updates: any) {
    try {
      const { data, error } = await supabaseAdmin
        .from('users')
        .update(updates)
        .eq('id', userId)
        .select()
        .single()

      if (error) throw error
      
      // Remove password hash
      const { password_hash, ...userWithoutPassword } = data
      return { success: true, user: userWithoutPassword }
    } catch (error) {
      console.error('Update user error:', error)
      return { success: false, message: 'فشل في تحديث البيانات' }
    }
  }

  // Package operations
  static async createPackage(packageData: {
    senderId: string
    receiverName: string
    receiverPhone: string
    receiverAddress: string
    receiverCity: string
    packageType: string
    weight: number
    dimensions: string
    pickupAddress: string
    pickupCity: string
    pickupDate: string
    specialInstructions?: string
  }) {
    try {
      const { data, error } = await supabaseAdmin
        .from('packages')
        .insert({
          sender_id: packageData.senderId,
          receiver_name: packageData.receiverName,
          receiver_phone: packageData.receiverPhone,
          receiver_address: packageData.receiverAddress,
          receiver_city: packageData.receiverCity,
          package_type: packageData.packageType,
          weight: packageData.weight,
          dimensions: packageData.dimensions,
          pickup_address: packageData.pickupAddress,
          pickup_city: packageData.pickupCity,
          pickup_date: packageData.pickupDate,
          special_instructions: packageData.specialInstructions,
        })
        .select()
        .single()

      if (error) throw error
      return { success: true, package: data }
    } catch (error) {
      console.error('Create package error:', error)
      return { success: false, message: 'فشل في إنشاء الطرد' }
    }
  }

  static async getPackagesByUserId(userId: string, userType: string) {
    try {
      let query = supabaseAdmin.from('packages').select(`
        *,
        sender:users!packages_sender_id_fkey(full_name, phone),
        driver:users!packages_driver_id_fkey(full_name, phone),
        storage_zone:storage_zones(name, location)
      `)

      if (userType === 'CLIENT') {
        query = query.eq('sender_id', userId)
      } else if (userType === 'DRIVER') {
        query = query.eq('driver_id', userId)
      }
      // ADMIN can see all packages (no filter)

      const { data, error } = await query.order('created_at', { ascending: false })

      if (error) throw error
      return { success: true, packages: data }
    } catch (error) {
      console.error('Get packages error:', error)
      return { success: false, message: 'فشل في جلب الطرود' }
    }
  }

  static async getPackageByTrackingNumber(trackingNumber: string) {
    try {
      const { data, error } = await supabaseAdmin
        .from('packages')
        .select(`
          *,
          sender:users!packages_sender_id_fkey(full_name, phone, city),
          driver:users!packages_driver_id_fkey(full_name, phone),
          storage_zone:storage_zones(name, location),
          deliveries(*)
        `)
        .eq('tracking_number', trackingNumber)
        .single()

      if (error) throw error
      return { success: true, package: data }
    } catch (error) {
      console.error('Get package by tracking error:', error)
      return { success: false, message: 'لم يتم العثور على الطرد' }
    }
  }

  static async updatePackageStatus(packageId: string, status: string, driverId?: string) {
    try {
      const updates: any = { status }
      if (driverId) updates.driver_id = driverId

      const { data, error } = await supabaseAdmin
        .from('packages')
        .update(updates)
        .eq('id', packageId)
        .select()
        .single()

      if (error) throw error
      return { success: true, package: data }
    } catch (error) {
      console.error('Update package status error:', error)
      return { success: false, message: 'فشل في تحديث حالة الطرد' }
    }
  }

  // Storage operations
  static async getStorageZones() {
    try {
      const { data, error } = await supabaseAdmin
        .from('storage_zones')
        .select(`
          *,
          manager:users(full_name, phone)
        `)
        .order('name')

      if (error) throw error
      return { success: true, storageZones: data }
    } catch (error) {
      console.error('Get storage zones error:', error)
      return { success: false, message: 'فشل في جلب المستودعات' }
    }
  }

  // Notification operations
  static async createNotification(userId: string, title: string, message: string, type: 'INFO' | 'WARNING' | 'ERROR' | 'SUCCESS' = 'INFO') {
    try {
      const { data, error } = await supabaseAdmin
        .from('notifications')
        .insert({
          user_id: userId,
          title,
          message,
          type
        })
        .select()
        .single()

      if (error) throw error
      return { success: true, notification: data }
    } catch (error) {
      console.error('Create notification error:', error)
      return { success: false, message: 'فشل في إرسال الإشعار' }
    }
  }

  static async getUserNotifications(userId: string) {
    try {
      const { data, error } = await supabaseAdmin
        .from('notifications')
        .select('*')
        .eq('user_id', userId)
        .order('created_at', { ascending: false })
        .limit(50)

      if (error) throw error
      return { success: true, notifications: data }
    } catch (error) {
      console.error('Get notifications error:', error)
      return { success: false, message: 'فشل في جلب الإشعارات' }
    }
  }

  static async markNotificationAsRead(notificationId: string) {
    try {
      const { data, error } = await supabaseAdmin
        .from('notifications')
        .update({ is_read: true })
        .eq('id', notificationId)
        .select()
        .single()

      if (error) throw error
      return { success: true, notification: data }
    } catch (error) {
      console.error('Mark notification read error:', error)
      return { success: false, message: 'فشل في تحديث الإشعار' }
    }
  }

  // Audit log operations
  static async createAuditLog(userId: string, action: string, entityType: string, entityId: string, oldValues?: any, newValues?: any, ipAddress?: string, userAgent?: string) {
    try {
      const { data, error } = await supabaseAdmin
        .from('audit_logs')
        .insert({
          user_id: userId,
          action,
          entity_type: entityType,
          entity_id: entityId,
          old_values: oldValues,
          new_values: newValues,
          ip_address: ipAddress,
          user_agent: userAgent
        })
        .select()
        .single()

      if (error) throw error
      return { success: true, auditLog: data }
    } catch (error) {
      console.error('Create audit log error:', error)
      return { success: false, message: 'فشل في تسجيل العملية' }
    }
  }

  // System settings operations
  static async getSystemSettings() {
    try {
      const { data, error } = await supabaseAdmin
        .from('system_settings')
        .select('*')
        .order('key')

      if (error) throw error
      
      // Convert to key-value object
      const settings: Record<string, string> = {}
      data.forEach(setting => {
        settings[setting.key] = setting.value
      })
      
      return { success: true, settings }
    } catch (error) {
      console.error('Get system settings error:', error)
      return { success: false, message: 'فشل في جلب إعدادات النظام' }
    }
  }

  static async updateSystemSetting(key: string, value: string) {
    try {
      const { data, error } = await supabaseAdmin
        .from('system_settings')
        .upsert({ key, value })
        .select()
        .single()

      if (error) throw error
      return { success: true, setting: data }
    } catch (error) {
      console.error('Update system setting error:', error)
      return { success: false, message: 'فشل في تحديث الإعداد' }
    }
  }

  // Real-time subscriptions
  static subscribeToUserNotifications(userId: string, callback: (payload: any) => void) {
    return supabase
      .channel('notifications')
      .on('postgres_changes', 
        { 
          event: 'INSERT', 
          schema: 'public', 
          table: 'notifications',
          filter: `user_id=eq.${userId}`
        }, 
        callback
      )
      .subscribe()
  }

  static subscribeToPackageUpdates(userId: string, callback: (payload: any) => void) {
    return supabase
      .channel('packages')
      .on('postgres_changes', 
        { 
          event: 'UPDATE', 
          schema: 'public', 
          table: 'packages',
          filter: `sender_id=eq.${userId}`
        }, 
        callback
      )
      .subscribe()
  }
}
