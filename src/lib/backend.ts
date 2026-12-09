// NEXT_PUBLIC_* values are embedded during `next build`; use a reachable HTTPS
// backend URL in a deployed frontend. The fallback supports local development.
export const BACKEND_URL = (
  process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:8001'
).replace(/\/+$/, '');
