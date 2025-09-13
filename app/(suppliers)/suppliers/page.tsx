'use client';
import { Typography, Button } from 'antd';
import SupplierGrid from '@/components/Suppliers/SupplierGrid';
import SupplierForm from '@/components/Suppliers/SupplierForm';
import { useState } from 'react';

export default function SuppliersPage() {
  const [open, setOpen] = useState(false);
  return (
    <div>
      <Typography.Title level={2}>Suppliers</Typography.Title>
      <Button type="primary" onClick={() => setOpen(true)} style={{ marginBottom: 12 }}>Add Supplier</Button>
      <SupplierGrid />
      <SupplierForm open={open} onClose={() => setOpen(false)} />
    </div>
  );
}