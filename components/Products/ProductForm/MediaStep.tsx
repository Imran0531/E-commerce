'use client';
import { Form, Input, Tag } from 'antd';

export default function MediaStep({ data, onChange }: any) {
  return (
    <Form layout="vertical" initialValues={data} onValuesChange={(_,all)=>onChange(all)}>
      <Form.Item label="Image URLs (comma separated)" name="images"><Input onChange={e=>onChange({ images: e.target.value.split(',').map(s=>s.trim()).filter(Boolean) })} /></Form.Item>
      <Form.Item label="Tags (comma separated)" name="tags"><Input onChange={e=>onChange({ tags: e.target.value.split(',').map(s=>s.trim()).filter(Boolean) })} /></Form.Item>
      <div>{(data.tags||[]).map((t:string)=><Tag key={t}>{t}</Tag>)}</div>
    </Form>
  );
}