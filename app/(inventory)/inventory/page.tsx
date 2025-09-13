'use client';
import { Row, Col, Card, Typography } from 'antd';
import StockTransactionGrid from '@/components/Inventory/StockTransactionGrid';
import StockAdjustmentPanel from '@/components/Inventory/StockAdjustmentPanel';
import InventoryCharts from '@/components/Inventory/InventoryCharts';

export default function InventoryPage() {
  return (
    <div>
      <Typography.Title level={2}>Inventory</Typography.Title>
      <Row gutter={[16,16]}>
        <Col xs={24} lg={10}><Card title="Quick Adjustment"><StockAdjustmentPanel /></Card></Col>
        <Col xs={24} lg={14}><Card title="Charts"><InventoryCharts /></Card></Col>
        <Col span={24}><Card title="Transactions"><StockTransactionGrid /></Card></Col>
      </Row>
    </div>
  );
}