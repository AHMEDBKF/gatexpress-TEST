// Temporary local authentication system for testing
// Replace this with real Supabase when you have correct credentials

interface User {
  id: string
  email: string
  fullName: string
  phone: string
  address: string
  city: string
  userType: 'CLIENT' | 'DRIVER' | 'ADMIN'
  createdAt: string
}

// In-memory user storage (replace with real database)
const users: Map<string, User & { password: string }> = new Map()

// Demo users and registered users
const demoUsers = [
  {
    id: 'demo-client-1',
    email: 'client@gatexpress.ma',
    password: 'client123',
    fullName: 'Demo Client',
    phone: '+212600000001',
    address: 'Demo Address',
    city: 'Casablanca',
    userType: 'CLIENT' as const,
    createdAt: new Date().toISOString()
  },
  {
    id: 'demo-driver-1',
    email: 'driver@gatexpress.ma',
    password: 'driver123',
    fullName: 'Demo Driver',
    phone: '+212600000002',
    address: 'Demo Address',
    city: 'Rabat',
    userType: 'DRIVER' as const,
    createdAt: new Date().toISOString()
  },
  {
    id: 'demo-admin-1',
    email: 'admin@gatexpress.ma',
    password: 'admin123',
    fullName: 'Demo Admin',
    phone: '+212600000003',
    address: 'Demo Address',
    city: 'Casablanca',
    userType: 'ADMIN' as const,
    createdAt: new Date().toISOString()
  },
  // Add the registered user for testing
  {
    id: '1661cff9-defd-477f-970c-b82c7a1f4068',
    email: 'ahmedboukhalef@outlook.com',
    password: `Azerty@&É"'`,
    fullName: 'ahmed boukhalef',
    phone: '+212635239195',
    address: 'LHRACH MABROUKA CHEMAIA',
    city: 'YOUSSOUFIA',
    userType: 'CLIENT' as const,
    createdAt: new Date().toISOString()
  }
]

// Initialize demo users
demoUsers.forEach(user => {
  users.set(user.email, user)
})

export const localAuth = {
  async signUp(userData: {
    email: string
    password: string
    fullName: string
    phone: string
    address: string
    city: string
    userType: 'CLIENT' | 'DRIVER' | 'ADMIN'
  }) {
    // Check if user exists
    if (users.has(userData.email)) {
      throw new Error('User already exists')
    }

    // Create new user
    const user: User & { password: string } = {
      id: `user-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      email: userData.email,
      password: userData.password, // In real app, this would be hashed
      fullName: userData.fullName,
      phone: userData.phone,
      address: userData.address,
      city: userData.city,
      userType: userData.userType,
      createdAt: new Date().toISOString()
    }

    users.set(userData.email, user)

    // Return user without password
    const { password, ...userWithoutPassword } = user
    return { user: userWithoutPassword }
  },

  async signIn(email: string, password: string) {
    console.log('Local auth signin attempt for:', email)
    console.log('Available users:', Array.from(users.keys()))
    
    const user = users.get(email)
    
    if (!user) {
      console.log('User not found:', email)
      throw new Error('Invalid credentials')
    }
    
    if (user.password !== password) {
      console.log('Password mismatch for user:', email)
      throw new Error('Invalid credentials')
    }

    console.log('Local auth successful for:', email)
    // Return user without password
    const { password: _, ...userWithoutPassword } = user
    return { user: userWithoutPassword }
  },

  async getUser(userId: string) {
    for (const user of users.values()) {
      if (user.id === userId) {
        const { password, ...userWithoutPassword } = user
        return userWithoutPassword
      }
    }
    return null
  },

  // Get all users (for testing)
  getAllUsers() {
    return Array.from(users.values()).map(({ password, ...user }) => user)
  }
}
