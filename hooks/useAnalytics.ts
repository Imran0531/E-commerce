'use client';
import { useEffect, useState } from 'react';

export function useInventoryStats() {
  const [data, setData] = useState<any>(null);
  useEffect(() => { fetch('/api/analytics/inventory').then(r=>r.json()).then(res=>setData(res.data)); }, []);
  return data;
}

export function useStockMovements() {
  const [data, setData] = useState<any[]>([]);
  useEffect(() => { fetch('/api/analytics/stock-movements').then(r=>r.json()).then(res=>setData(res.data)); }, []);
  return data;
}

export function useCategoryStats() {
  const [data, setData] = useState<any[]>([]);
  useEffect(() => { fetch('/api/analytics/categories').then(r=>r.json()).then(res=>setData(res.data)); }, []);
  return data;
}