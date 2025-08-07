import { NextResponse } from "next/server"
import type { NextRequest } from "next/server"

const locales = ["ar", "en", "fr", "es"]
const defaultLocale = "fr"

// Protected routes that require authentication
const protectedRoutes = [
  "/admin/dashboard",
  "/client/dashboard", 
  "/livreur/dashboard",
  "/api/admin"
]

function getLocale(request: NextRequest) {
  // Check if there is any supported locale in the pathname
  const { pathname } = request.nextUrl
  const pathnameHasLocale = locales.some((locale) => pathname.startsWith(`/${locale}/`) || pathname === `/${locale}`)

  if (pathnameHasLocale) return

  // Redirect if there is no locale
  const locale = defaultLocale
  request.nextUrl.pathname = `/${locale}${pathname}`
  return NextResponse.redirect(request.nextUrl)
}

function checkAuth(request: NextRequest) {
  const { pathname } = request.nextUrl
  
  // Check if route is protected
  const isProtectedRoute = protectedRoutes.some(route => pathname.startsWith(route))
  
  if (!isProtectedRoute) {
    return null // Not a protected route, continue
  }

  // For API routes, check authorization header
  if (pathname.startsWith('/api/')) {
    const authHeader = request.headers.get('authorization')
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return NextResponse.json(
        { error: 'Authentication required' },
        { status: 401 }
      )
    }
    // Token validation would happen in the API route itself
    return null
  }

  // For page routes, check auth cookie
  const token = request.cookies.get('auth_token')?.value
  
  if (!token) {
    // No token, redirect to login
    const loginUrl = new URL('/signin', request.url)
    return NextResponse.redirect(loginUrl)
  }

  // Auth successful, continue
  return null
}

export function middleware(request: NextRequest) {
  // Skip middleware for API routes and static files
  if (request.nextUrl.pathname.startsWith('/api') ||
      request.nextUrl.pathname.startsWith('/_next') || 
      request.nextUrl.pathname.startsWith('/favicon') ||
      request.nextUrl.pathname.includes('.')) {
    return NextResponse.next()
  }

  // Check authentication first
  const authResult = checkAuth(request)
  if (authResult) {
    return authResult
  }

  // Then handle locale
  const localeResult = getLocale(request)
  if (localeResult) {
    return localeResult
  }

  return NextResponse.next()
}

export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     * - public folder
     */
    "/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)",
  ],
}