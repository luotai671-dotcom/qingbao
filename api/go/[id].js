import { GO_TARGETS } from '../_go-targets.mjs';

export default function handler(req, res) {
  const rawId = req.query?.id;
  const id = (Array.isArray(rawId) ? rawId[0] : String(rawId || '')).toLowerCase();
  const target = GO_TARGETS[id];

  if (!target) {
    res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate, max-age=0');
    res.setHeader('X-Robots-Tag', 'noindex, nofollow');
    res.status(404).send('Not Found');
    return;
  }

  res.setHeader('Location', target);
  res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate, max-age=0');
  res.setHeader('Pragma', 'no-cache');
  res.setHeader('Referrer-Policy', 'no-referrer');
  res.setHeader('X-Robots-Tag', 'noindex, nofollow');
  res.status(302).end();
}
