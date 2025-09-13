'use client';
import { Card } from 'antd';
import { useStockMovements, useCategoryStats } from '@/hooks/useAnalytics';

export default function InventoryCharts(){
  const moves = useStockMovements();
  const cats = useCategoryStats();
  return (
    <div style={{ display:'grid', gridTemplateColumns:'1fr', gap: 12 }}>
      <Card title="Daily Stock Movements (30d)">
        <pre style={{ maxHeight: 200, overflow: 'auto' }}>{JSON.stringify(moves, null, 2)}</pre>
      </Card>
      <Card title="Category Distribution">
        <pre style={{ maxHeight: 200, overflow: 'auto' }}>{JSON.stringify(cats, null, 2)}</pre>
      </Card>
    </div>
  );
}