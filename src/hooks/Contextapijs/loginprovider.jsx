import { createContext, useEffect, useState } from "react";

export const LoginContext = createContext();

export const LoginProvider = ({ children }) => {
  const initialState = { accessToken: "", refreshToken: "" };
  const [islogindata, setIsloginData] = useState(() => {
    const savedData = localStorage.getItem("login");
    return savedData
      ? JSON.parse(savedData)
      : { accessToken: "", refreshToken: "" };
  });

  useEffect(() => {
    localStorage.setItem("login", JSON.stringify(islogindata));
  }, [islogindata]);

  const updateLogin = (newData) => {
    setIsloginData((prev) => ({ ...prev, ...newData }));
  };

  const logout = () => {
    setIsloginData(initialState);
  };
  return (
    <LoginContext.Provider value={{ ...islogindata, updateLogin, logout }}>
      {children}
    </LoginContext.Provider>
  );
};
