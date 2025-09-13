'use client';
import { Card, Col, Row, Statistic } from 'antd';
import { useInventoryStats } from '@/hooks/useAnalytics';

export default function InventoryStats() {
  const stats = useInventoryStats();
  return (
    <Row gutter={[16,16]}>
      <Col xs={24} md={8}><Card><Statistic title="Total Products" value={stats?.totalProducts ?? 0} /></Card></Col>
      <Col xs={24} md={8}><Card><Statistic title="Total Stock Units" value={stats?.totalStock ?? 0} /></Card></Col>
      <Col xs={24} md={8}><Card prefix="$"><Statistic title="Inventory Value" value={stats?.totalValue ?? 0} precision={2} /></Card></Col>
    </Row>
  );
}