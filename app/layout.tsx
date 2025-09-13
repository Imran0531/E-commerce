// import '../styles/globals.css'; 
// import { ReactNode } from 'react';
// import { ConfigProvider, Layout, Menu } from 'antd';
// import Link from 'next/link';

// export default function RootLayout({ children }: { children: ReactNode }) {
//   return (
//     <html lang="en">
//       <body>
//         <ConfigProvider>
//           <Layout style={{ minHeight: '100vh' }}>
//             <Layout.Sider breakpoint="lg" collapsedWidth="0">
//               <div style={{ color: 'white', padding: 16, fontWeight: 700 }}>Inventory Pro</div>
//               <Menu theme="dark" mode="inline" items={[
//                 { key: 'dashboard', label: <Link href="/dashboard">Dashboard</Link> },
//                 { key: 'products', label: <Link href="/products">Products</Link> },
//                 { key: 'inventory', label: <Link href="/inventory">Inventory</Link> },
//                 { key: 'suppliers', label: <Link href="/suppliers">Suppliers</Link> },
//               ]} />
//             </Layout.Sider>
//             <Layout>
//               <Layout.Header style={{ background: '#fff' }} />
//               <Layout.Content style={{ margin: 16 }}>{children}</Layout.Content>
//             </Layout>
//           </Layout>
//         </ConfigProvider>
//       </body>
//     </html>
//   );
// }
"use client"; // ✅ Make this a Client Component

import 'antd/dist/reset.css';
import "../styles/globals.css";
import { ReactNode } from "react";
import { ConfigProvider, Layout, Menu } from "antd";
import Link from "next/link";

// Destructure Layout components
const { Header, Content, Sider } = Layout;

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <ConfigProvider>
          <Layout style={{ minHeight: "100vh" }}>
            <Sider breakpoint="lg" collapsedWidth="0">
              <div style={{ color: "white", padding: 16, fontWeight: 700 }}>
                E-Commerce
              </div>
              <Menu
                theme="dark"
                mode="inline"
                items={[
                  {
                    key: "dashboard",
                    label: <Link href="/dashboard">Dashboard</Link>,
                  },
                  {
                    key: "products",
                    label: <Link href="/products">Products</Link>,
                  },
                  {
                    key: "inventory",
                    label: <Link href="/inventory">Inventory</Link>,
                  },
                  {
                    key: "suppliers",
                    label: <Link href="/suppliers">Suppliers</Link>,
                  },
                ]}
              />
            </Sider>

            <Layout>
              <Header style={{ background: "#fff", padding: 0 }} />
              <Content style={{ margin: 16 }}>{children}</Content>
            </Layout>
          </Layout>
        </ConfigProvider>
      </body>
    </html>
  );
}
