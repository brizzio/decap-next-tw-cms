import { NextResponse } from 'next/server';

export function middleware(request) {
  const userAgent = request.headers.get('user-agent') || '';
  const url = request.nextUrl;

  console.log('middleware', {url, userAgent})

  // Let everything else through
  return NextResponse.next();
}
