'use client';
import { Modal, Form, Input, Switch } from 'antd';

export default function SupplierForm({ open, onClose }:{ open:boolean; onClose:()=>void }){
  const [form] = Form.useForm();
  const onOk = async () => {
    const values = await form.validateFields();
    const r = await fetch('/api/suppliers', { method: 'POST', headers: { 'Content-Type':'application/json' }, body: JSON.stringify(values) });
    if (r.ok) { form.resetFields(); onClose(); }
  };
  return (
    <Modal open={open} title="Add Supplier" onCancel={onClose} onOk={onOk}>
      <Form form={form} layout="vertical" initialValues={{ isActive: true }}>
        <Form.Item label="Name" name="name" rules={[{ required: true }]}><Input /></Form.Item>
        <Form.Item label="Email" name="email" rules={[{ required: true, type: 'email' }]}><Input /></Form.Item>
        <Form.Item label="Phone" name="phone"><Input /></Form.Item>
        <Form.Item label="Street" name={["address","street"]}><Input /></Form.Item>
        <Form.Item label="City" name={["address","city"]}><Input /></Form.Item>
        <Form.Item label="State" name={["address","state"]}><Input /></Form.Item>
        <Form.Item label="Zip" name={["address","zipCode"]}><Input /></Form.Item>
        <Form.Item label="Active" name="isActive" valuePropName="checked"><Switch /></Form.Item>
      </Form>
    </Modal>
  );
}