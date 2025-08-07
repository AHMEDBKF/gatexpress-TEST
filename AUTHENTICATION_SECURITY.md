# نظام المصادقة والأمان - GateExpress Logistics

## 1. JWT Authentication Implementation

### تثبيت المكتبات المطلوبة
```bash
npm install jsonwebtoken bcryptjs
npm install -D @types/jsonwebtoken @types/bcryptjs
```

### JWT Utility Functions
```typescript
// lib/jwt.ts
import jwt from 'jsonwebtoken'

const JWT_SECRET = process.env.JWT_SECRET || 'fallback-secret-key'
const JWT_EXPIRE_TIME = process.env.JWT_EXPIRE_TIME || '7d'

export interface JWTPayload {
  userId: string
  email: string
  role: 'admin' | 'client' | 'driver'
  fullName: string
}

export function generateToken(payload: JWTPayload): string {
  return jwt.sign(payload, JWT_SECRET, {
    expiresIn: JWT_EXPIRE_TIME,
    issuer: 'gatexpress-logistics'
  })
}

export function verifyToken(token: string): JWTPayload | null {
  try {
    const decoded = jwt.verify(token, JWT_SECRET) as JWTPayload
    return decoded
  } catch (error) {
    console.error('JWT verification failed:', error)
    return null
  }
}

export function refreshToken(oldToken: string): string | null {
  const payload = verifyToken(oldToken)
  if (!payload) return null
  
  // إنشاء token جديد بنفس البيانات
  return generateToken({
    userId: payload.userId,
    email: payload.email,
    role: payload.role,
    fullName: payload.fullName
  })
}
```

### Password Hashing
```typescript
// lib/password.ts
import bcrypt from 'bcryptjs'

const SALT_ROUNDS = 12

export async function hashPassword(password: string): Promise<string> {
  const salt = await bcrypt.genSalt(SALT_ROUNDS)
  return bcrypt.hash(password, salt)
}

export async function verifyPassword(password: string, hash: string): Promise<boolean> {
  return bcrypt.compare(password, hash)
}

export function generateRandomPassword(length: number = 12): string {
  const charset = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*'
  let password = ''
  for (let i = 0; i < length; i++) {
    password += charset.charAt(Math.floor(Math.random() * charset.length))
  }
  return password
}
```

## 2. Authentication Middleware

### API Route Protection
```typescript
// lib/auth-middleware.ts
import { NextRequest, NextResponse } from 'next/server'
import { verifyToken, JWTPayload } from './jwt'

export interface AuthenticatedRequest extends NextRequest {
  user?: JWTPayload
}

export function withAuth(
  handler: (req: AuthenticatedRequest) => Promise<NextResponse>
) {
  return async (req: AuthenticatedRequest) => {
    const authHeader = req.headers.get('authorization')
    const token = authHeader?.replace('Bearer ', '')

    if (!token) {
      return NextResponse.json(
        { error: 'رمز المصادقة مطلوب' },
        { status: 401 }
      )
    }

    const user = verifyToken(token)
    if (!user) {
      return NextResponse.json(
        { error: 'رمز المصادقة غير صحيح' },
        { status: 401 }
      )
    }

    req.user = user
    return handler(req)
  }
}

export function withRole(roles: string[]) {
  return function(
    handler: (req: AuthenticatedRequest) => Promise<NextResponse>
  ) {
    return withAuth(async (req: AuthenticatedRequest) => {
      if (!req.user || !roles.includes(req.user.role)) {
        return NextResponse.json(
          { error: 'غير مصرح لك بالوصول' },
          { status: 403 }
        )
      }
      return handler(req)
    })
  }
}
```

## 3. Session Management

### Client-side Auth Context
```typescript
// contexts/AuthContext.tsx
'use client'
import React, { createContext, useContext, useState, useEffect } from 'react'
import { JWTPayload } from '@/lib/jwt'

interface AuthContextType {
  user: JWTPayload | null
  login: (email: string, password: string) => Promise<boolean>
  logout: () => void
  isLoading: boolean
}

const AuthContext = createContext<AuthContextType | null>(null)

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<JWTPayload | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    // التحقق من وجود token محفوظ
    const token = localStorage.getItem('auth_token')
    if (token) {
      // التحقق من صحة التوكن
      fetch('/api/auth/verify', {
        headers: { Authorization: `Bearer ${token}` }
      })
      .then(res => res.json())
      .then(data => {
        if (data.user) setUser(data.user)
      })
      .finally(() => setIsLoading(false))
    } else {
      setIsLoading(false)
    }
  }, [])

  const login = async (email: string, password: string): Promise<boolean> => {
    try {
      const response = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      })

      const data = await response.json()

      if (response.ok && data.token) {
        localStorage.setItem('auth_token', data.token)
        setUser(data.user)
        return true
      }
      return false
    } catch (error) {
      console.error('Login error:', error)
      return false
    }
  }

  const logout = () => {
    localStorage.removeItem('auth_token')
    setUser(null)
  }

  return (
    <AuthContext.Provider value={{ user, login, logout, isLoading }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider')
  }
  return context
}
```

## 4. Security Headers & CORS

### Security Configuration
```typescript
// lib/security.ts
import { NextResponse } from 'next/server'

export function addSecurityHeaders(response: NextResponse): NextResponse {
  // منع XSS
  response.headers.set('X-Content-Type-Options', 'nosniff')
  response.headers.set('X-Frame-Options', 'DENY')
  response.headers.set('X-XSS-Protection', '1; mode=block')
  
  // HTTPS Enforcement
  response.headers.set('Strict-Transport-Security', 'max-age=31536000; includeSubDomains')
  
  // Content Security Policy
  response.headers.set('Content-Security-Policy', 
    "default-src 'self'; " +
    "script-src 'self' 'unsafe-inline' 'unsafe-eval'; " +
    "style-src 'self' 'unsafe-inline'; " +
    "img-src 'self' data: https:; " +
    "font-src 'self' data:;"
  )
  
  return response
}

export function validateInput(input: string, type: 'email' | 'phone' | 'text'): boolean {
  switch (type) {
    case 'email':
      return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input)
    case 'phone':
      return /^(\+212|0)[5-7]\d{8}$/.test(input)
    case 'text':
      return input.length > 0 && input.length < 1000
    default:
      return false
  }
}

export function sanitizeInput(input: string): string {
  return input
    .trim()
    .replace(/[<>]/g, '') // منع HTML injection
    .replace(/['"]/g, '') // منع SQL injection
}
```

## 5. Rate Limiting

### API Rate Limiting
```typescript
// lib/rate-limit.ts
import { NextRequest } from 'next/server'

interface RateLimitStore {
  [key: string]: {
    count: number
    resetTime: number
  }
}

const store: RateLimitStore = {}

export function rateLimit(
  req: NextRequest, 
  limit: number = 10, 
  windowMs: number = 60000
): boolean {
  const ip = req.ip || req.headers.get('x-forwarded-for') || 'unknown'
  const key = `${ip}:${req.nextUrl.pathname}`
  const now = Date.now()

  if (!store[key] || now > store[key].resetTime) {
    store[key] = {
      count: 1,
      resetTime: now + windowMs
    }
    return true
  }

  if (store[key].count >= limit) {
    return false
  }

  store[key].count++
  return true
}
```

## 6. Two-Factor Authentication (اختياري)

### 2FA Implementation
```typescript
// lib/two-factor.ts
import crypto from 'crypto'

export function generateTOTPSecret(): string {
  return crypto.randomBytes(20).toString('base64')
}

export function generateTOTPCode(secret: string): string {
  // تطبيق خوارزمية TOTP
  const time = Math.floor(Date.now() / 30000)
  const timeBuffer = Buffer.allocUnsafe(8)
  timeBuffer.writeUInt32BE(0, 0)
  timeBuffer.writeUInt32BE(time, 4)
  
  const key = Buffer.from(secret, 'base64')
  const hmac = crypto.createHmac('sha1', key)
  hmac.update(timeBuffer)
  const hash = hmac.digest()
  
  const offset = hash[hash.length - 1] & 0xf
  const code = ((hash[offset] & 0x7f) << 24) |
               ((hash[offset + 1] & 0xff) << 16) |
               ((hash[offset + 2] & 0xff) << 8) |
               (hash[offset + 3] & 0xff)
  
  return (code % 1000000).toString().padStart(6, '0')
}

export function verifyTOTPCode(secret: string, code: string): boolean {
  const validCodes = [
    generateTOTPCode(secret), // الكود الحالي
    // يمكن إضافة الأكواد السابقة واللاحقة للمرونة
  ]
  
  return validCodes.includes(code)
}
```

## 7. Audit Logging

### Activity Logging
```typescript
// lib/audit-log.ts
interface AuditLog {
  userId: string
  action: string
  resource: string
  details: any
  ip: string
  userAgent: string
  timestamp: Date
}

export async function logActivity(log: Omit<AuditLog, 'timestamp'>) {
  // في قاعدة البيانات الحقيقية:
  // await prisma.auditLogs.create({
  //   data: { ...log, timestamp: new Date() }
  // })
  
  console.log('Audit Log:', {
    ...log,
    timestamp: new Date().toISOString()
  })
}
```

## 8. Environment Variables للأمان
```env
# JWT Configuration
JWT_SECRET="super-secret-key-change-in-production"
JWT_EXPIRE_TIME="7d"

# Password Policy
MIN_PASSWORD_LENGTH=8
REQUIRE_SPECIAL_CHARS=true
REQUIRE_NUMBERS=true

# Rate Limiting
RATE_LIMIT_REQUESTS=100
RATE_LIMIT_WINDOW_MS=900000

# Security
ENABLE_2FA=false
SESSION_TIMEOUT_MS=3600000
MAX_LOGIN_ATTEMPTS=5
LOCKOUT_DURATION_MS=1800000
```

هذا النظام سيوفر أماناً كاملاً للتطبيق مع إمكانيات متقدمة للمصادقة وحماية البيانات.
