'use client';
import { useEffect, useState } from 'react';

export function useTransactions(params: Record<string, any> = {}) {
  const [data, setData] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    setLoading(true);
    const qs = new URLSearchParams(params as any).toString();
    fetch(`/api/stock-transactions?${qs}`).then(r => r.json()).then(res => { setData(res.data); setLoading(false); });
  }, [JSON.stringify(params)]);
  return { data, loading };
}

export function useLowStock() {
  const [data, setData] = useState<any[]>([]);
  useEffect(() => { fetch('/api/products/low-stock').then(r=>r.json()).then(res=>setData(res.data)); }, []);
  return data;
}