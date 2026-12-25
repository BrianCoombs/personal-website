// Add a registry entry and a standalone HTML file in private-apps/for-fun/.
// Files are served only after the route handler verifies the session cookie.
export const funApps = [
  {
    slug: 'blackjack',
    title: 'Blackjack lab',
    description: 'A single-deck table for exploring card counts, bet sizing, and basic strategy. Includes a manual session tracker.',
    category: 'Cards & probability',
    symbol: '♠',
    file: 'blackjack.html',
  },
] as const;

export function findFunApp(slug: string) {
  return funApps.find(app => app.slug === slug);
}

export function safeReturnPath(value: string | null) {
  return funApps.some(app => value === `/for-fun/apps/${app.slug}`) ? value! : '/for-fun';
}
