import { NextRequest, NextResponse } from 'next/server'
import { verifyToken, JWTPayload } from './jwt'

export interface AuthenticatedRequest extends NextRequest {
  user?: JWTPayload
}

export function withAuth(
  handler: (req: AuthenticatedRequest, ...args: any[]) => Promise<NextResponse>,
  allowedUserTypes?: ('ADMIN' | 'CLIENT' | 'DRIVER')[]
) {
  return async (req: AuthenticatedRequest, ...args: any[]) => {
    try {
      // Get token from Authorization header
      const authHeader = req.headers.get('authorization')
      const token = authHeader?.replace('Bearer ', '')

      if (!token) {
        return NextResponse.json(
          { error: 'Missing authentication token' },
          { status: 401 }
        )
      }

      // Verify token
      const payload = verifyToken(token)
      if (!payload) {
        return NextResponse.json(
          { error: 'Invalid or expired token' },
          { status: 401 }
        )
      }

      // Check user type permissions
      if (allowedUserTypes && !allowedUserTypes.includes(payload.userType)) {
        return NextResponse.json(
          { error: 'Insufficient permissions' },
          { status: 403 }
        )
      }

      // Check user status
      if (payload.status !== 'ACTIVE') {
        return NextResponse.json(
          { error: 'Account is not active' },
          { status: 403 }
        )
      }

      // Add user to request
      req.user = payload

      // Call the handler
      return await handler(req, ...args)
    } catch (error) {
      console.error('Authentication middleware error:', error)
      return NextResponse.json(
        { error: 'Authentication failed' },
        { status: 500 }
      )
    }
  }
}

export function adminOnly(
  handler: (req: AuthenticatedRequest, ...args: any[]) => Promise<NextResponse>
) {
  return withAuth(handler, ['ADMIN'])
}

export function clientOnly(
  handler: (req: AuthenticatedRequest, ...args: any[]) => Promise<NextResponse>
) {
  return withAuth(handler, ['CLIENT'])
}

export function driverOnly(
  handler: (req: AuthenticatedRequest, ...args: any[]) => Promise<NextResponse>
) {
  return withAuth(handler, ['DRIVER'])
}

export function adminOrDriver(
  handler: (req: AuthenticatedRequest, ...args: any[]) => Promise<NextResponse>
) {
  return withAuth(handler, ['ADMIN', 'DRIVER'])
}
