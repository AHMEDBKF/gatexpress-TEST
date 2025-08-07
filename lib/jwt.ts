import jwt from 'jsonwebtoken'

const JWT_SECRET = process.env.JWT_SECRET || 'fallback-secret-key-for-development'
const JWT_EXPIRE_TIME = process.env.JWT_EXPIRE_TIME || '7d'

export interface JWTPayload {
  userId: string
  email: string
  userType: 'ADMIN' | 'CLIENT' | 'DRIVER'
  fullName: string
  status: string
}

export function generateToken(payload: JWTPayload): string {
  return jwt.sign(
    payload as object, 
    JWT_SECRET, 
    {
      expiresIn: JWT_EXPIRE_TIME,
      issuer: 'gatexpress-logistics'
    }
  )
}

export function verifyToken(token: string): JWTPayload | null {
  try {
    const decoded = jwt.verify(token, JWT_SECRET) as jwt.JwtPayload & JWTPayload
    return {
      userId: decoded.userId,
      email: decoded.email,
      userType: decoded.userType,
      fullName: decoded.fullName,
      status: decoded.status
    }
  } catch (error) {
    console.error('JWT verification failed:', error)
    return null
  }
}

export function refreshToken(oldToken: string): string | null {
  const payload = verifyToken(oldToken)
  if (!payload) return null
  
  // Create new token with same data
  return generateToken({
    userId: payload.userId,
    email: payload.email,
    userType: payload.userType,
    fullName: payload.fullName,
    status: payload.status
  })
}
