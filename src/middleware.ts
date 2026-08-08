import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

// Simple in-memory rate limiter
const rateLimitMap = new Map<string, { count: number; lastReset: number }>();

const RATE_LIMIT = 50; // Max requests
const WINDOW_MS = 60 * 1000; // 1 minute

export function middleware(request: NextRequest) {
  const ip = request.ip ?? request.headers.get('x-forwarded-for') ?? '127.0.0.1';
  const now = Date.now();

  let limitData = rateLimitMap.get(ip);

  if (!limitData) {
    limitData = { count: 0, lastReset: now };
  }

  if (now - limitData.lastReset > WINDOW_MS) {
    limitData.count = 0;
    limitData.lastReset = now;
  }

  if (limitData.count >= RATE_LIMIT) {
    return new NextResponse('Too Many Requests', { status: 429 });
  }

  limitData.count += 1;
  rateLimitMap.set(ip, limitData);

  return NextResponse.next();
}

export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     */
    '/((?!_next/static|_next/image|favicon.ico).*)',
  ],
};
