'use client';
import { Modal, Steps } from 'antd';
import { useState } from 'react';
import BasicInfoStep from './ProductForm/BasicInfoStep';
import PricingStep from './ProductForm/PricingStep';
import InventoryStep from './ProductForm/InventoryStep';
import MediaStep from './ProductForm/MediaStep';

export default function ProductModal({ open, onClose }:{ open:boolean; onClose:()=>void }){
  const [current, setCurrent] = useState(0);
  const [formData, setFormData] = useState<any>({ images: [], isActive: true });

  const steps = [
    { title: 'Basic', content: <BasicInfoStep data={formData} onChange={(d:any)=>setFormData((s:any)=>({ ...s, ...d }))} /> },
    { title: 'Pricing', content: <PricingStep data={formData} onChange={(d:any)=>setFormData((s:any)=>({ ...s, ...d }))} /> },
    { title: 'Inventory', content: <InventoryStep data={formData} onChange={(d:any)=>setFormData((s:any)=>({ ...s, ...d }))} /> },
    { title: 'Media', content: <MediaStep data={formData} onChange={(d:any)=>setFormData((s:any)=>({ ...s, ...d }))} /> },
  ];

  const handleFinish = async () => {
    const r = await fetch('/api/products', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(formData) });
    if (r.ok) { onClose(); setCurrent(0); } else { const e = await r.json(); alert(e.error || 'Failed'); }
  };

  return (
    <Modal title="Add Product" open={open} onCancel={onClose} onOk={current === steps.length-1 ? handleFinish : () => setCurrent(c=>c+1)} okText={current === steps.length-1 ? 'Create' : 'Next'}>
      <Steps current={current} items={steps.map(s=>({ title: s.title }))} style={{ marginBottom: 16 }} />
      <div>{steps[current].content}</div>
    </Modal>
  );
}