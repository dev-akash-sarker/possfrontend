import { useContext, useEffect, type ReactNode } from "react";
import { LoginContext } from "../hooks/Contextapijs/loginprovider";
import { useNavigate } from "react-router";

// Define the interface for your props
interface ProtectedDashboardProps {
  children: ReactNode;
}

const ProtectedDashboard = ({ children }: ProtectedDashboardProps) => {
  const { refreshToken } = useContext(LoginContext);
  const navigate = useNavigate();

  const isAuthenticated = refreshToken && refreshToken.length > 0;

  useEffect(() => {
    if (!isAuthenticated) {
      // If NOT logged in, send to signin
      navigate("/admin/signin");
    } else {
      navigate("/admin");
    }
  }, [isAuthenticated, navigate]);

  // If not authenticated, return null to prevent flickering while redirecting
  return isAuthenticated ? <>{children}</> : null;
};

export default ProtectedDashboard;
