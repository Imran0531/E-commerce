'use client';
import { useEffect, useMemo, useState } from 'react';

export type Product = any;

export function useProducts(initialQuery: Record<string, any> = {}) {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [data, setData] = useState<Product[]>([]);
  const [pagination, setPagination] = useState({ page: 1, limit: 20, total: 0 });
  const [query, setQuery] = useState({ ...initialQuery });

  const qs = useMemo(() => new URLSearchParams(query as any).toString(), [query]);

  useEffect(() => {
    let mounted = true;
    setLoading(true);
    fetch(`/api/products?${qs}`)
      .then(r => r.json())
      .then(res => { if (!mounted) return; setData(res.data); setPagination(res.pagination); setLoading(false); })
      .catch(e => { if (!mounted) return; setError(String(e)); setLoading(false); });
    return () => { mounted = false; };
  }, [qs]);

  return { data, loading, error, pagination, query, setQuery, refresh: () => setQuery(q => ({ ...q })) };
}