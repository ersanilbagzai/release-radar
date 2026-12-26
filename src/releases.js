// Reads the newest releases of a public GitHub project. No login needed.
export async function getReleases(repo, count = 10) {
  const response = await fetch(`https://api.github.com/repos/${repo}/releases?per_page=${count}`);
  if (!response.ok) throw new Error(`GitHub answered ${response.status}`);
  return (await response.json()).map(toRow);
}

export function toRow(release) {
  const line = (release.body ?? '').split('\n').find((text) => /^\s*[-*] /.test(text)) ?? 'No notes';
  return { version: release.tag_name, date: release.published_at, note: line.replace(/^\s*[-*] /, '').trim() };
}
