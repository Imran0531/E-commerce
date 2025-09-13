'use client';
import { List, Tag } from 'antd';
import { useLowStock } from '@/hooks/useInventory';

export default function LowStockAlerts() {
  const items = useLowStock();
  return (
    <List dataSource={items}
      renderItem={(it:any) => (
        <List.Item>
          <List.Item.Meta title={`${it.name} (${it.sku})`} description={`${it.brand} • ${it.category}`} />
          <div>
            <Tag color="red">Stock {it.currentStock}/{it.minimumStock}</Tag>
          </div>
        </List.Item>
      )}
    />
  );
}