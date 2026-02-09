import { Layout } from "antd";


import AdminPanel from "./adminPanel/AdminPanel";
import { Outlet } from "react-router";

export default function Adminsidebar() {
  return (
      <Layout style={{ minHeight: "100vh" }}>
        <Layout.Sider width={256} theme="light">
          <AdminPanel />
        </Layout.Sider>
        
        <Layout.Content style={{ padding: "24px" }}>
          <Outlet/>
        </Layout.Content>
      </Layout>
  );
}
