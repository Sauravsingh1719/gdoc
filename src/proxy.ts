import { NextRequest, NextResponse } from 'next/server';
import { getToken } from 'next-auth/jwt';

export async function proxy(request: NextRequest) {
  const token = await getToken({ 
    req: request, 
    secret: process.env.NEXTAUTH_SECRET 
  });

  const url = request.nextUrl;
  const pathname = url.pathname;

  const isPublicPath = 
    pathname === '/signin' || 
    pathname.startsWith('/api/auth') || 
    pathname === '/api/seed-admin' ||
    pathname.startsWith('/_next') || 
    pathname.includes('favicon.ico');

  if (!token && !isPublicPath) {
    const signInUrl = new URL('/signin', request.url);
    signInUrl.searchParams.set('callbackUrl', pathname);
    return NextResponse.redirect(signInUrl);
  }

  if (token && pathname === '/signin') {
    return NextResponse.redirect(new URL('/', request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/((?!_next/static|_next/image|favicon.ico).*)'],
};