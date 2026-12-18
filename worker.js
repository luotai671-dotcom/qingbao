import { GO_TARGETS } from './functions/_go-targets.js';

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const pathname = url.pathname;

    if (pathname === '/go' || pathname === '/go/' || pathname.startsWith('/go/')) {
      const rest = pathname.replace(/^\/go\/?/, '').replace(/\/+$/, '');
      if (!rest || rest.includes('/')) {
        return new Response('Not Found', {
          status: 404,
          headers: {
            'Content-Type': 'text/plain; charset=utf-8',
            'Cache-Control': 'no-store, no-cache, must-revalidate, max-age=0',
            'X-Robots-Tag': 'noindex, nofollow'
          }
        });
      }

      const id = rest.toLowerCase();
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

    return env.ASSETS.fetch(request);
  }
};
