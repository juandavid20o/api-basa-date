import { NextResponse } from 'next/server';

export function middleware(request) {
  const isLoggedIn = request.cookies.get('isLoggedIn');

  // Si no está logueado y trata de entrar a algo que no sea /login
  if (!isLoggedIn && request.nextUrl.pathname !== '/login') {
    return NextResponse.redirect(new URL('/login', request.url));
  }
  
  // Si ya está logueado y trata de entrar al /login, lo mandamos al inventario
  if (isLoggedIn && request.nextUrl.pathname === '/login') {
    return NextResponse.redirect(new URL('/', request.url));
  }
  
  return NextResponse.next();
}

// Configuración para que el middleware sepa qué rutas vigilar
export const config = {
  matcher: ['/((?!api|_next/static|_next/image|favicon.ico).*)'],
};