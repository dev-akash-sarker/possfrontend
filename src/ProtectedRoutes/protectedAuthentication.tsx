import { useContext, useEffect, type ReactNode } from "react";
import { LoginContext } from "../hooks/Contextapijs/loginprovider";
import { useNavigate } from "react-router";

// Define the interface for your props
interface ProtectedAuthProps {
  children: ReactNode;
}

const ProtectedAuthentication = ({ children }: ProtectedAuthProps) => {
  const { refreshToken } = useContext(LoginContext);
  const navigate = useNavigate();

  const isAuthenticated = refreshToken && refreshToken.length > 0;

  useEffect(() => {
    if (isAuthenticated) {
      // If NOT logged in, send to signin
      navigate("/admin");
    } else {
      navigate("admin/signin");
    }
  }, [isAuthenticated, navigate]);

  // If not authenticated, return null to prevent flickering while redirecting
  return isAuthenticated ? <>{children}</> : null;
};

export default ProtectedAuthentication;
