'use client';
import { Table, Tag } from 'antd';
import useSWR from 'swr';
const fetcher = (u:string)=>fetch(u).then(r=>r.json());

export default function SupplierGrid(){
  const { data } = useSWR('/api/suppliers', fetcher);
  const columns = [
    { title: 'Name', dataIndex: ['name'] },
    { title: 'Email', dataIndex: ['email'] },
    { title: 'Phone', dataIndex: ['phone'] },
    { title: 'Active', dataIndex: ['isActive'], render:(v:boolean)=> <Tag color={v?'green':'red'}>{v?'Yes':'No'}</Tag> },
  ];
  return <Table rowKey={(r:any)=>r._id} columns={columns} dataSource={data?.data||[]} />
}