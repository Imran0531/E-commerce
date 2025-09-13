'use client';
import { Form, Input, Select, Switch } from 'antd';

export default function BasicInfoStep({ data, onChange }: any) {
  return (
    <Form layout="vertical" initialValues={data} onValuesChange={(_,all)=>onChange(all)}>
      <Form.Item label="Name" name="name" rules={[{ required: true }]}><Input /></Form.Item>
      <Form.Item label="SKU" name="sku" rules={[{ required: true }]}><Input /></Form.Item>
      <Form.Item label="Description" name="description"><Input.TextArea rows={3} /></Form.Item>
      <Form.Item label="Category" name="category" rules={[{ required: true }]}><Select options={[{value:'Electronics'},{value:'Apparel'},{value:'Grocery'}]} showSearch /></Form.Item>
      <Form.Item label="Brand" name="brand" rules={[{ required: true }]}><Input /></Form.Item>
      <Form.Item label="Active" name="isActive" valuePropName="checked"><Switch /></Form.Item>
    </Form>
  );
}