export function escapeXml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

export function toRfc822(dateStr: string): string {
  const iso = dateStr.includes('T') ? dateStr : `${dateStr.replace(' ', 'T')}+08:00`;
  return new Date(iso).toUTCString();
}

export function toIso(dateStr: string): string {
  const iso = dateStr.includes('T') ? dateStr : `${dateStr.replace(' ', 'T')}+08:00`;
  return new Date(iso).toISOString();
}
