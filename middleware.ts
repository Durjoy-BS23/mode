import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'
import { verifyJWT } from '@/lib/auth'

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl

  // Get token from cookie
  const token = request.cookies.get('auth_token')?.value

  // Verify if user is authenticated
  const isAuthenticated = token ? await verifyJWT(token) : null

  // Protected routes - require authentication
  const isProtectedRoute =
    pathname.startsWith('/dashboard') || pathname.startsWith('/issues')

  // Public marketing routes - redirect if authenticated
  const isMarketingRoute =
    pathname === '/' ||
    pathname === '/features' ||
    pathname === '/pricing' ||
    pathname === '/faq'

  // If user is not authenticated and trying to access protected routes
  if (!isAuthenticated && isProtectedRoute) {
    const url = request.nextUrl.clone()
    url.pathname = '/signin'
    url.searchParams.set('redirect', pathname)
    return NextResponse.redirect(url)
  }

  // If user is authenticated and trying to access marketing pages
  if (isAuthenticated && isMarketingRoute) {
    const url = request.nextUrl.clone()
    url.pathname = '/dashboard'
    return NextResponse.redirect(url)
  }

  // Handle API routes
  if (pathname.startsWith('/api')) {
    const authHeader = request.headers.get('Authorization')

    // Also check for token in cookies as fallback
    const cookieToken = request.cookies.get('auth_token')?.value

    let apiToken: string | null = null

    // Extract token from Authorization header (Bearer scheme)
    if (authHeader?.startsWith('Bearer ')) {
      apiToken = authHeader.substring(7)
    } else if (cookieToken) {
      apiToken = cookieToken
    }

    if (!apiToken) {
      return NextResponse.json(
        { success: false, message: 'Authorization token is required' },
        { status: 401 }
      )
    }

    // Verify the JWT token
    const payload = await verifyJWT(apiToken)

    if (!payload) {
      return NextResponse.json(
        { success: false, message: 'Invalid or expired token' },
        { status: 401 }
      )
    }

    // Token is valid - add user info to request headers
    const response = NextResponse.next()
    response.headers.set('X-User-Id', payload.userId)
    return response
  }

  // Continue with the request
  return NextResponse.next()
}

// Configure the middleware to run on protected routes, marketing routes, and API routes
export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - api (handled separately in middleware)
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     */
    '/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)',
  ],
}
