'use client';
import { Button, Form, Input, InputNumber, Radio } from 'antd';

export default function StockAdjustmentPanel(){
  const [form] = Form.useForm();
  const onFinish = async (values:any) => {
    const { productId, type, quantity, reason, referenceId } = values;
    const r = await fetch(`/api/products/${productId}/stock`, { method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify({ type, quantity, reason, referenceId }) });
    if (!r.ok) { const e = await r.json(); alert(e.error || 'Failed'); return; }
    form.resetFields();
  };
  return (
    <Form form={form} layout="vertical" onFinish={onFinish}>
      <Form.Item label="Product ID" name="productId" rules={[{ required: true }]}><Input /></Form.Item>
      <Form.Item label="Type" name="type" initialValue="IN"><Radio.Group options={[{label:'IN',value:'IN'},{label:'OUT',value:'OUT'},{label:'ADJUSTMENT',value:'ADJUSTMENT'}]} /></Form.Item>
      <Form.Item label="Quantity" name="quantity" rules={[{ required:true }]}><InputNumber min={1} style={{ width:'100%' }} /></Form.Item>
      <Form.Item label="Reason" name="reason" rules={[{ required:true }]}><Input /></Form.Item>
      <Form.Item label="Reference" name="referenceId"><Input /></Form.Item>
      <Button type="primary" htmlType="submit">Apply</Button>
    </Form>
  );
}