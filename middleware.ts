import { NextResponse } from "next/server"
import type { NextRequest } from "next/server"

const locales = ["ar", "en", "fr", "es"]
const defaultLocale = "fr"

// Protected routes that require authentication
const protectedRoutes = [
  "/admin",
  "/client",
  "/driver",
  "/livreur", // ensure FR/AR path is protected
  "/api/admin",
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

  // Locale extraction
  const segments = pathname.split('/').filter(Boolean)
  const maybeLocale = segments[0]
  const locale = locales.includes(maybeLocale) ? maybeLocale : defaultLocale

  // Check if route is protected (works with or without locale prefix)
  const pathnameWithoutLocale = locales.includes(maybeLocale)
    ? `/${segments.slice(1).join('/')}`
    : pathname

  const isProtectedRoute = protectedRoutes.some(route =>
    pathnameWithoutLocale.startsWith(route)
  )

  if (!isProtectedRoute) return null

  // For API routes, check authorization header
  if (pathname.startsWith('/api/')) {
    const authHeader = request.headers.get('authorization')
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return NextResponse.json({ error: 'Authentication required' }, { status: 401 })
    }
    return null
  }

  // For page routes, check auth cookie
  // Support both legacy and new cookie names
  const token = request.cookies.get('auth_token')?.value || request.cookies.get('auth-token')?.value
  if (!token) {
    // Redirect to localized sign-in
    const loginUrl = new URL(`/${locale}/signin`, request.url)
    return NextResponse.redirect(loginUrl)
  }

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