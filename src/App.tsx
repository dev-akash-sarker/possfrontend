import { Routes, Route } from "react-router";
import AdminRegistration from "./admin/registration/index.tsx";
import AdminLogin from "./admin/login/index.tsx";
import "./App.css";
import Home from "./hooks/Contextapijs/Home.jsx";
import { useContext, useState } from "react";
import { LoginContext } from "./hooks/Contextapijs/loginprovider.jsx";
import Adminsidebar from "./admin/index.tsx";
import Addproduct from "./admin/product/addproduct/index.tsx";
import ViewProduct from "./admin/product/viewproduct/index.tsx";
import HomeCentral from "./home/index.tsx";
import Dashboard from "./admin/dashboard/Dashboard.tsx";
import ProtectedDashboard from "./ProtectedRoutes/protectedDashbord.tsx";
import ProtectedAuthentication from "./ProtectedRoutes/protectedAuthentication.tsx";

function App() {
  const { logout, refreshToken } = useContext(LoginContext);
  const [adminext, setAdminext] = useState<boolean>(false);

  setTimeout(
    () => {
      logout();
    },
    60 * 60 * 1000,
  );

  const isExist = async () => {
    try {
      const response = await fetch("http://localhost:8000/auth/admin-exists");

      // Always check if the response is okay (status 200-299)
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      setAdminext(data.exists);
      return data; // Return the data so you can use it
    } catch (error) {
      console.error("Error:", error);
    }
  };

  if (refreshToken.length === 0) {
    isExist();
  }

  return (
    <>
      <Routes>
        <Route path="/" element={<HomeCentral />} />
        <Route
          path="/admin"
          element={
            <ProtectedDashboard>
              <Adminsidebar />
            </ProtectedDashboard>
          }
        >
          <Route
            index
            element={
              <ProtectedDashboard>
                <Dashboard />
              </ProtectedDashboard>
            }
          />
          <Route
            path="product/addproduct"
            element={
              <ProtectedDashboard>
                <Addproduct />
              </ProtectedDashboard>
            }
          />
          <Route
            path="product/allproduct"
            element={
              <ProtectedDashboard>
                <ViewProduct />
              </ProtectedDashboard>
            }
          />
        </Route>
        <Route path="/hooks/contextapi/js/home" element={<Home />} />
        {!adminext && (
          <Route path="/admin/signup" element={<AdminRegistration />} />
        )}

        <Route
          path="/admin/signin"
          element={
            <ProtectedAuthentication>
              <AdminLogin />
            </ProtectedAuthentication>
          }
        />

        {refreshToken !== "" && (
          <Route path="/admin" element={<Adminsidebar />} />
        )}
      </Routes>
    </>
  );
}

export default App;
