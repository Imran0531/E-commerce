'use client';
import { Button, Dropdown } from 'antd';

export default function BulkOperations(){
  const items = [
    { key: 'price+5', label: 'Increase Price by 5%' },
    { key: 'price-5', label: 'Decrease Price by 5%' },
    { key: 'category', label: 'Change Category' },
    { key: 'export', label: 'Export Selected' },
  ];
  const onClick = ({ key }: any) => alert(`TODO: ${key}`);
  return <Dropdown menu={{ items, onClick }}><Button>Bulk Operations</Button></Dropdown>;
}