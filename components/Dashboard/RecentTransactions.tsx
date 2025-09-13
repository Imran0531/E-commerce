'use client';
import { Table, Tag } from 'antd';
import { useTransactions } from '@/hooks/useInventory';

export default function RecentTransactions() {
  const { data, loading } = useTransactions();
  const columns = [
    { title: 'Date', dataIndex: 'createdAt', render: (d:string) => new Date(d).toLocaleString() },
    { title: 'Type', dataIndex: 'type', render: (t:string) => <Tag color={t==='IN'?'green': t==='OUT'?'red':'gold'}>{t}</Tag> },
    { title: 'Qty', dataIndex: 'quantity' },
    { title: 'Reason', dataIndex: 'reason' },
    { title: 'Ref', dataIndex: 'referenceId' },
  ];
  return <Table size="small" rowKey={(r:any)=>r._id} loading={loading} columns={columns} dataSource={data.slice(0,20)} pagination={false} />
}