// 'use client';
// import { Button, Space, Typography } from 'antd';
// import ProductGrid from '@/components/Products/ProductGrid';
// import ProductModal from '@/components/Products/ProductModal';
// import BulkOperations from '@/components/Products/BulkOperations';
// import { useState } from 'react';

// export default function ProductsPage() {
//   const [open, setOpen] = useState(false);
//   return (
//     <div>
//       <Typography.Title level={2}>Products</Typography.Title>
//       <Space style={{ marginBottom: 12 }}>
//         <Button type="primary" onClick={() => setOpen(true)}>Add Product</Button>
//         <BulkOperations />
//       </Space>
//       <ProductGrid />
//       <ProductModal open={open} onClose={() => setOpen(false)} />
//     </div>
//   );
// }
"use client";

import { Button, Space, Typography } from "antd";
import ProductGrid from "@/components/Products/ProductGrid";
import ProductModal from "@/components/Products/ProductModal";
import BulkOperations from "@/components/Products/BulkOperations";
import { useState } from "react";

export default function ProductsPage() {
  const [open, setOpen] = useState(false);

  return (
    <div style={{ padding: 20 }}>
      {/* Page Title */}
      <Typography.Title level={2} style={{ marginBottom: 20 }}>
        Products
      </Typography.Title>

      {/* Top Action Bar */}
      <Space wrap style={{ marginBottom: 20 }}>
        <Button type="primary" onClick={() => setOpen(true)}>
          Add Product
        </Button>
        <BulkOperations />
      </Space>

      {/* Product Grid (Table) */}
      <div style={{ background: "#fff", padding: 16, borderRadius: 8 }}>
        <ProductGrid />
      </div>

      {/* Add/Edit Product Modal */}
      <ProductModal open={open} onClose={() => setOpen(false)} />
    </div>
  );
}
