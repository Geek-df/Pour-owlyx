export function formatBytesFr(bytes: number): string {
  if (!bytes || bytes <= 0) return '0 o';
  if (bytes < 1024) return `${bytes} o`;
  const kb = bytes / 1024;
  if (kb < 1024) return `${kb.toFixed(0)} Ko`;
  const mb = kb / 1024;
  return `${mb.toFixed(2).replace('.', ',')} Mo`;
}

export function formatDateFr(iso: string): string {
  if (!iso) return '—';
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  return new Intl.DateTimeFormat('fr-FR', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  }).format(d);
}

export function padModuleId(id: number): string {
  return String(id).padStart(3, '0');
}

export function formatIntFr(n: number): string {
  return new Intl.NumberFormat('fr-FR').format(n);
}

/**
 * Calcule le numéro d'étape de production pour un module (1..800) :
 * - Étape 1 : PDF 001–005 (5)
 * - Étape 2 : PDF 006–010 (5)
 * - Étapes 3 à 16 : lots de 60 PDF (011–070, 071–130, …, 791–800)
 */
export function getStepForModuleId(id: number): number {
  if (id <= 5) return 1;
  if (id <= 10) return 2;
  return 2 + Math.ceil((id - 10) / 60);
}

