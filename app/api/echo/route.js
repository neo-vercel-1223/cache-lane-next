import { NextResponse } from 'next/server';
export async function GET(request) {
  const u = new URL(request.url);
  const cc = u.searchParams.get('cc');
  const res = NextResponse.json({
    cookie: request.headers.get('cookie'),
    xfh: request.headers.get('x-forwarded-host'),
    rsc: request.headers.get('rsc'),
    url: request.url,
    ts: Date.now(),
  });
  if (cc === 'public') res.headers.set('Cache-Control', 'public, s-maxage=60');
  if (cc === 'private') res.headers.set('Cache-Control', 'private, no-store');
  return res;
}
