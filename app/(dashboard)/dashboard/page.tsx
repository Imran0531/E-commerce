'use client';
import { Card, Col, Row, Typography } from 'antd';
import InventoryStats from '@/components/Dashboard/InventoryStats';
import LowStockAlerts from '@/components/Dashboard/LowStockAlerts';
import RecentTransactions from '@/components/Dashboard/RecentTransactions';

export default function DashboardPage() {
  return (
    <div>
      <Typography.Title level={2}>Dashboard</Typography.Title>
      <Row gutter={[16,16]}>
        <Col span={24}><InventoryStats /></Col>
        <Col xs={24} lg={14}><Card title="Low Stock"><LowStockAlerts /></Card></Col>
        <Col xs={24} lg={10}><Card title="Recent Transactions"><RecentTransactions /></Card></Col>
      </Row>
    </div>
  );
}