import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function proxy(request: NextRequest) {
    const token = request.cookies.get('mock_auth_token');
    const { pathname } = request.nextUrl;

    // Protect /add-item route
    if (pathname === '/add-item') {
        if (!token) {
            return NextResponse.redirect(new URL('/login', request.url));
        }
    }

    // Redirect from login if already authenticated
    if (pathname === '/login') {
        if (token) {
            return NextResponse.redirect(new URL('/items', request.url));
        }
    }

    return NextResponse.next();
}

export const config = {
    matcher: ['/add-item', '/login'],
};
