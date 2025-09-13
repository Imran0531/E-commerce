import type { NextRequest } from 'next/server';

export function middleware(_req: NextRequest) {
  // TODO: implement auth & RBAC. Currently pass‑through.
}

export const config = { matcher: ['/dashboard', '/products', '/inventory', '/suppliers', '/api/:path*'] };
