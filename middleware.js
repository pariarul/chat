import { NextResponse } from 'next/server';
import { verifyToken } from './src/lib/auth.js';

export function middleware(request) {
    const token = request.cookies.get('auth_token')?.value;

    const isAuthPage = request.nextUrl.pathname.startsWith('/login') ||
        request.nextUrl.pathname.startsWith('/register');
    const isChatPage = request.nextUrl.pathname.startsWith('/chat');

    if (isChatPage && !token) {
        return NextResponse.redirect(new URL('/login', request.url));
    }

    if (isAuthPage && token) {
        return NextResponse.redirect(new URL('/chat', request.url));
    }

    return NextResponse.next();
}

export const config = {
    matcher: ['/chat/:path*', '/login', '/register'],
};
