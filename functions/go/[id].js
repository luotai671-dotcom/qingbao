import { GO_TARGETS } from '../_go-targets.js';

export function onRequest(context) {
  const rawId = context.params?.id;
  const id = Array.isArray(rawId) ? rawId[0] : String(rawId || '').toLowerCase();
  const target = GO_TARGETS[id];

  if (!target) {
    return new Response('Not Found', {
      status: 404,
      headers: {
        'Content-Type': 'text/plain; charset=utf-8',
        'Cache-Control': 'no-store, no-cache, must-revalidate, max-age=0',
        'X-Robots-Tag': 'noindex, nofollow'
      }
    });
  }

  return new Response(null, {
    status: 302,
    headers: {
      Location: target,
      'Cache-Control': 'no-store, no-cache, must-revalidate, max-age=0',
      Pragma: 'no-cache',
      'Referrer-Policy': 'no-referrer',
      'X-Robots-Tag': 'noindex, nofollow'
    }
  });
}
