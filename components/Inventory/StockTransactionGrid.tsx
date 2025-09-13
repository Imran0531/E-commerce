'use client';
import { Table, Tag } from 'antd';
import { useTransactions } from '@/hooks/useInventory';

export default function StockTransactionGrid(){
  const { data, loading } = useTransactions();
  const columns = [
    { title: 'Date', dataIndex: 'createdAt', sorter: (a:any,b:any)=> new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime(), render:(d:string)=>new Date(d).toLocaleString() },
    { title: 'Type', dataIndex: 'type', render:(t:string)=><Tag color={t==='IN'?'green':t==='OUT'?'red':'gold'}>{t}</Tag> },
    { title: 'Qty', dataIndex: 'quantity' },
    { title: 'Reason', dataIndex: 'reason' },
    { title: 'Ref', dataIndex: 'referenceId' },
    { title: 'By', dataIndex: 'performedBy' },
  ];
  return <Table rowKey={(r:any)=>r._id} loading={loading} columns={columns} dataSource={data} />
}