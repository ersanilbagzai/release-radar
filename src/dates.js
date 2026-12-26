// Turns a release date into short words: "today", "yesterday", "5 days ago".
export function ago(iso, now = new Date()) {
  const date = new Date(iso);
  const days = now.getDate() - date.getDate();
  if (days === 0) return 'today';
  if (days === 1) return 'yesterday';
  return `${days} days ago`;
}
