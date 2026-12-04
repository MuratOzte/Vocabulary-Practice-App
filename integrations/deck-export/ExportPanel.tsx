import { useEffect, useState } from 'react';
interface Props { tenantId: string; deckTenantId: string; load: () => Promise<string[]> }
export function ExportPanel({ tenantId, deckTenantId, load }: Props) {
  const [words, setWords] = useState<string[]>([]);
  const [error, setError] = useState('');
  useEffect(() => {
    let cancelled = false;
    if (tenantId !== deckTenantId) return;
    setWords([]);
    setError('');
    load().then(result => { if (!cancelled) setWords(result); })
      .catch(() => { if (!cancelled) setError('Export unavailable'); });
    return () => { cancelled = true; };
  }, [tenantId, deckTenantId, load]);
  if (tenantId !== deckTenantId) return <p>Forbidden</p>;
  if (error) return <p role="alert">{error}</p>;
  return <ul>{words.map((word, index) => <li key={index}>{word}</li>)}</ul>;
}
