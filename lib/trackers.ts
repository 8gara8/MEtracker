/**
 * The four trackers, in the order every one of them shows them in the bar at the top of the page: ME, Europe, Cyber, Unveiling. `id` "me" is
 * this site (its tab links to "/" and is marked); the others are their sites' production addresses.
 */
export const TRACKERS = [
  { id: 'me', label: 'ME', href: '/' },
  { id: 'europe', label: 'Europe', href: 'https://europetracker.vercel.app' },
  { id: 'cyber', label: 'Cyber', href: 'https://cybertracker-alpha.vercel.app' },
  { id: 'unveiling', label: 'Unveiling', href: 'https://unveilingtracker.vercel.app' },
] as const;

/** The tracker whose site this is. */
export const THIS_TRACKER = 'me';
