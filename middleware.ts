import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'
import { verifyJWT } from '@/lib/auth'

export async function middleware(request: NextRequest) {
  if (request.nextUrl.pathname.startsWith('/api')) {
    const authHeader = request.headers.get('Authorization')

    // Also check for token in cookies as fallback
    const cookieToken = request.cookies.get('auth_token')?.value

    let token: string | null = null

    // Extract token from Authorization header (Bearer scheme)
    if (authHeader?.startsWith('Bearer ')) {
      token = authHeader.substring(7)
    } else if (cookieToken) {
      token = cookieToken
    }

    if (!token) {
      return NextResponse.json(
        { success: false, message: 'Authorization token is required' },
        { status: 401 }
      )
    }

    // Verify the JWT token
    const payload = await verifyJWT(token)

    if (!payload) {
      return NextResponse.json(
        { success: false, message: 'Invalid or expired token' },
        { status: 401 }
      )
    }

    // Token is valid - you can optionally add user info to request headers
    const response = NextResponse.next()
    response.headers.set('X-User-Id', payload.userId)
    return response
  }

  // Continue with the request for non-API routes
  return NextResponse.next()
}

// Configure the middleware to only run on API routes
export const config = {
  matcher: '/api/:path*',
}
