// 'use client';
// import { useMemo, useRef, useState } from 'react';
// import { AgGridReact } from '@ag-grid-community/react';
// import { ClientSideRowModelModule } from '@ag-grid-community/client-side-row-model';
// import { ColDef } from '@ag-grid-community/core';
// import { Button, Input, Space, Tag } from 'antd';
// import { useProducts } from '@/hooks/useProducts';

// export default function ProductGrid() {
//   const gridRef = useRef<AgGridReact>(null as any);
//   const { data, loading, setQuery } = useProducts();
//   const [q, setQ] = useState('');

//   const columnDefs = useMemo<ColDef[]>(() => ([
//     { headerName: 'Image', field: 'images', width: 90, cellRenderer: (p:any)=> <img src={p.value?.[0] || '/placeholder.png'} width={48} height={48} style={{ objectFit:'cover', borderRadius: 6 }} /> },
//     { headerName: 'Name', field: 'name', flex: 1 },
//     { headerName: 'SKU', field: 'sku', width: 140 },
//     { headerName: 'Category', field: 'category', width: 140 },
//     { headerName: 'Brand', field: 'brand', width: 140 },
//     { headerName: 'Price', field: 'price', width: 120, valueFormatter: p=> `$${p.value?.toFixed(2)}` },
//     { headerName: 'Stock', field: 'currentStock', width: 120, cellRenderer: (p:any)=>{
//       const v = p.value, min = p.data.minimumStock;
//       const color = v < min ? 'red' : v < min * 1.5 ? 'orange' : 'green';
//       return <Tag color={color}>{v}</Tag>;
//     }},
//     { headerName: 'Min/Max', valueGetter: p=> `${p.data.minimumStock}/${p.data.maximumStock}`, width: 120 },
//     { headerName: 'Active', field: 'isActive', width: 90 },
//   ]), []);

//   const defaultColDef = useMemo(() => ({ sortable: true, filter: true, resizable: true }), []);

//   return (
//     <div style={{ height: '70vh', width: '100%' }} className="ag-theme-quartz">
//       <Space style={{ marginBottom: 8 }}>
//         <Input.Search allowClear placeholder="Search name, brand, category" value={q} onChange={e=>setQ(e.target.value)} onSearch={(v)=>setQuery(s=>({ ...s, q: v }))} />
//         <Button onClick={()=>gridRef.current?.api.exportDataAsCsv()}>Export CSV</Button>
//       </Space>
//       <AgGridReact
//         ref={gridRef as any}
//         rowData={data}
//         columnDefs={columnDefs}
//         defaultColDef={defaultColDef}
//         loadingOverlayComponentParams={{ loadingMessage: 'Loading products...' }}
//         modules={[ClientSideRowModelModule]}
//         animateRows
//       />
//     </div>
//   );
// }
'use client';
import { useMemo, useRef, useState } from 'react';
import { AgGridReact } from '@ag-grid-community/react';
import { ClientSideRowModelModule } from '@ag-grid-community/client-side-row-model';
import { ColDef } from '@ag-grid-community/core';
import { Button, Input, Space, Tag } from 'antd';
import { useProducts } from '@/hooks/useProducts';

// ✅ Import AG Grid CSS themes
import 'ag-grid-community/styles/ag-grid.css';
import 'ag-grid-community/styles/ag-theme-quartz.css';

export default function ProductGrid() {
  const gridRef = useRef<AgGridReact>(null as any);
  const { data, loading, setQuery } = useProducts();
  const [q, setQ] = useState('');

  const columnDefs = useMemo<ColDef[]>(() => ([
    {
      headerName: 'Image',
      field: 'images',
      width: 90,
      cellRenderer: (p: any) => (
        <img
          src={p.value?.[0] || '/placeholder.png'}
          width={48}
          height={48}
          style={{ objectFit: 'cover', borderRadius: 6 }}
        />
      )
    },
    { headerName: 'Name', field: 'name', flex: 1 },
    { headerName: 'SKU', field: 'sku', width: 140 },
    { headerName: 'Category', field: 'category', width: 140 },
    { headerName: 'Brand', field: 'brand', width: 140 },
    {
      headerName: 'Price',
      field: 'price',
      width: 120,
      valueFormatter: p => `₹${Number(p.value).toLocaleString('en-IN')}`
    },
    {
      headerName: 'Stock',
      field: 'currentStock',
      width: 120,
      cellRenderer: (p: any) => {
        const v = p.value, min = p.data.minimumStock;
        const color = v < min ? 'red' : v < min * 1.5 ? 'orange' : 'green';
        return <Tag color={color}>{v}</Tag>;
      }
    },
    {
      headerName: 'Min/Max',
      valueGetter: p => `${p.data.minimumStock}/${p.data.maximumStock}`,
      width: 120
    },
    { headerName: 'Active', field: 'isActive', width: 90 },
  ]), []);

  const defaultColDef = useMemo(() => ({
    sortable: true,
    filter: true,
    resizable: true,
  }), []);

  return (
    <div style={{ height: '70vh', width: '100%' }} className="ag-theme-quartz">
      <Space style={{ marginBottom: 8 }}>
        <Input.Search
          allowClear
          placeholder="Search name, brand, category"
          value={q}
          onChange={e => setQ(e.target.value)}
          onSearch={(v) => setQuery(s => ({ ...s, q: v }))}
        />
        <Button onClick={() => gridRef.current?.api.exportDataAsCsv()}>
          Export CSV
        </Button>
      </Space>
      <AgGridReact
        ref={gridRef as any}
        rowData={data}
        columnDefs={columnDefs}
        defaultColDef={defaultColDef}
        rowHeight={60}   // ✅ keeps rows aligned properly
        headerHeight={50}
        animateRows
        modules={[ClientSideRowModelModule]}
        overlayLoadingTemplate={'<span class="ag-overlay-loading-center">Loading products...</span>'}
      />
    </div>
  );
}
