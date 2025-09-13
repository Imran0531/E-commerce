'use client';
import { Form, InputNumber, Select } from 'antd';
import useSWR from 'swr';

const fetcher = (u:string)=>fetch(u).then(r=>r.json());

export default function PricingStep({ data, onChange }: any) {
  const { data: suppliers } = useSWR('/api/suppliers', fetcher);
  return (
    <Form layout="vertical" initialValues={data} onValuesChange={(_,all)=>onChange(all)}>
      <Form.Item label="Price" name="price" rules={[{ required: true }]}><InputNumber min={0} style={{ width:'100%' }} /></Form.Item>
      <Form.Item label="Cost Price" name="costPrice" rules={[{ required: true }]}><InputNumber min={0} style={{ width:'100%' }} /></Form.Item>
      <Form.Item label="Supplier" name="supplierId"><Select options={(suppliers?.data||[]).map((s:any)=>({ value: s._id, label: s.name }))} showSearch /></Form.Item>
    </Form>
  );
}