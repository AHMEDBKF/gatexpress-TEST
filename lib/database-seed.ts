import { prisma } from './database'
import { hashPassword } from './password'

export async function seedDatabase() {
  try {
    console.log('🌱 Starting database seeding...')

    // Check if users already exist
    const existingUsers = await prisma.user.count()
    if (existingUsers > 0) {
      console.log('📊 Database already has users, skipping seed.')
      return
    }

    // Create admin user
    const adminPassword = await hashPassword('admin123')
    const admin = await prisma.user.create({
      data: {
        fullName: 'مدير النظام',
        email: 'admin@gatexpress.ma',
        password: adminPassword,
        phone: '+212600000000',
        userType: 'ADMIN',
        status: 'ACTIVE',
        city: 'الدار البيضاء',
        address: 'شارع محمد الخامس، الدار البيضاء'
      }
    })

    // Create sample client
    const clientPassword = await hashPassword('client123')
    const client = await prisma.user.create({
      data: {
        fullName: 'أحمد محمد الحسني',
        email: 'ahmed.hassan@email.com',
        password: clientPassword,
        phone: '+212612345678',
        userType: 'CLIENT',
        status: 'ACTIVE',
        city: 'الدار البيضاء',
        address: 'حي المعاريف، شارع محمد الخامس'
      }
    })

    // Create sample driver
    const driverPassword = await hashPassword('driver123')
    const driver = await prisma.user.create({
      data: {
        fullName: 'يوسف بن علي السائق',
        email: 'youssef.driver@email.com',
        password: driverPassword,
        phone: '+212634567890',
        userType: 'DRIVER',
        status: 'ACTIVE',
        city: 'فاس',
        address: 'حي النرجس، زنقة الياسمين',
        licenseNumber: 'ABC123456',
        vehicleType: 'VAN',
        vehiclePlate: '123456 ب'
      }
    })

    // Create pending users for approval testing
    const pendingClientPassword = await hashPassword('pending123')
    const pendingClient = await prisma.user.create({
      data: {
        fullName: 'فاطمة الزهراء العلوي',
        email: 'fatima.alaoui@email.com',
        password: pendingClientPassword,
        phone: '+212623456789',
        userType: 'CLIENT',
        status: 'PENDING',
        city: 'الرباط',
        address: 'حي أكدال، شارع الأمير مولاي عبد الله'
      }
    })

    const pendingDriverPassword = await hashPassword('pending123')
    const pendingDriver = await prisma.user.create({
      data: {
        fullName: 'حسن بن محمد',
        email: 'hassan.driver@email.com',
        password: pendingDriverPassword,
        phone: '+212656789012',
        userType: 'DRIVER',
        status: 'PENDING',
        city: 'طنجة',
        address: 'حي السلام، شارع الوحدة',
        licenseNumber: 'DEF789012',
        vehicleType: 'MOTORCYCLE',
        vehiclePlate: '789012 ط'
      }
    })

    // Create storage zones
    const storageZones = await Promise.all([
      prisma.storageZone.create({
        data: {
          name: 'منطقة التخزين الرئيسية - الدار البيضاء',
          location: 'الدار البيضاء، المنطقة الصناعية',
          capacity: 1000,
          currentUsage: 0,
          status: 'ACTIVE'
        }
      }),
      prisma.storageZone.create({
        data: {
          name: 'منطقة التخزين - الرباط',
          location: 'الرباط، منطقة سلا الصناعية',
          capacity: 500,
          currentUsage: 0,
          status: 'ACTIVE'
        }
      }),
      prisma.storageZone.create({
        data: {
          name: 'منطقة التخزين - فاس',
          location: 'فاس، المنطقة الحرة',
          capacity: 300,
          currentUsage: 0,
          status: 'MAINTENANCE'
        }
      })
    ])

    // Create sample packages
    const packages = await Promise.all([
      prisma.package.create({
        data: {
          trackingNumber: 'GE2025001',
          clientId: client.id,
          senderName: client.fullName,
          senderPhone: client.phone,
          senderAddress: client.address || '',
          receiverName: 'مريم الإدريسي',
          receiverPhone: '+212645678901',
          receiverAddress: 'حي جليز، شارع محمد السادس، مراكش',
          weight: 2.5,
          dimensions: '30x20x15 سم',
          packageType: 'DOCUMENTS',
          status: 'PENDING',
          priority: 'NORMAL',
          value: 500.0,
          description: 'وثائق مهمة'
        }
      }),
      prisma.package.create({
        data: {
          trackingNumber: 'GE2025002',
          clientId: client.id,
          senderName: client.fullName,
          senderPhone: client.phone,
          senderAddress: client.address || '',
          receiverName: 'عبد الرحمن بنعلي',
          receiverPhone: '+212667890123',
          receiverAddress: 'حي الأندلس، شارع الأطلس، أغادير',
          weight: 5.0,
          dimensions: '40x30x25 سم',
          packageType: 'ELECTRONICS',
          status: 'IN_TRANSIT',
          priority: 'HIGH',
          value: 2000.0,
          description: 'جهاز كمبيوتر محمول',
          assignedDriverId: driver.id
        }
      })
    ])

    // Create deliveries
    const deliveries = await Promise.all([
      prisma.delivery.create({
        data: {
          packageId: packages[1].id,
          driverId: driver.id,
          scheduledDate: new Date(Date.now() + 24 * 60 * 60 * 1000), // Tomorrow
          status: 'ASSIGNED',
          priority: 'HIGH'
        }
      })
    ])

    // Create system settings
    const settings = await prisma.systemSettings.create({
      data: {
        siteName: 'GateExpress Logistics',
        contactEmail: 'contact@gatexpress.ma',
        contactPhone: '+212500000000',
        address: 'شارع محمد الخامس، الدار البيضاء، المغرب',
        workingHours: 'الإثنين - الجمعة: 8:00 - 18:00',
        emergencyPhone: '+212600000000',
        maxPackageWeight: 50.0,
        maxPackageValue: 50000.0,
        deliveryRadius: 100,
        maintenanceMode: false
      }
    })

    console.log('✅ Database seeding completed successfully!')
    console.log(`👤 Created ${await prisma.user.count()} users`)
    console.log(`📦 Created ${await prisma.package.count()} packages`)
    console.log(`🏢 Created ${await prisma.storageZone.count()} storage zones`)
    console.log(`🚚 Created ${await prisma.delivery.count()} deliveries`)
    
    console.log('\n🔑 Test credentials:')
    console.log('Admin: admin@gatexpress.ma / admin123')
    console.log('Client: ahmed.hassan@email.com / client123')
    console.log('Driver: youssef.driver@email.com / driver123')
    
  } catch (error) {
    console.error('❌ Database seeding failed:', error)
    throw error
  }
}

// Helper function to clear database (for development)
export async function clearDatabase() {
  try {
    console.log('🧹 Clearing database...')
    
    // Delete in reverse order of dependencies
    await prisma.auditLog.deleteMany()
    await prisma.notification.deleteMany()
    await prisma.delivery.deleteMany()
    await prisma.package.deleteMany()
    await prisma.storageZone.deleteMany()
    await prisma.user.deleteMany()
    await prisma.systemSettings.deleteMany()
    
    console.log('✅ Database cleared successfully!')
  } catch (error) {
    console.error('❌ Database clearing failed:', error)
    throw error
  }
}
