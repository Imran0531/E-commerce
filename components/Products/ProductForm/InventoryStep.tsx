'use client';
import { Form, InputNumber } from 'antd';

export default function InventoryStep({ data, onChange }: any) {
  return (
    <Form layout="vertical" initialValues={data} onValuesChange={(_,all)=>onChange(all)}>
      <Form.Item label="Current Stock" name="currentStock" rules={[{ required: true }]}><InputNumber min={0} style={{ width:'100%' }} /></Form.Item>
      <Form.Item label="Minimum Stock" name="minimumStock"><InputNumber min={0} style={{ width:'100%' }} /></Form.Item>
      <Form.Item label="Maximum Stock" name="maximumStock"><InputNumber min={0} style={{ width:'100%' }} /></Form.Item>
    </Form>
  );
}