import { createContext, useEffect, useState } from "react";

// createContext return a Context component, not an variable
// The first letter of the Context component's name must be uppercase
export const BioContext = createContext();
export const BioProvider = ({ children }) => {
  const [data, setData] = useState(() => {
    const savedData = localStorage.getItem("BioData");
    return savedData
      ? JSON.parse(savedData)
      : { myname: "akash", myage: 30, car: "" };
  });

  useEffect(() => {
    localStorage.setItem("BioData", JSON.stringify(data));
  }, [data]);

  const updateBio = (newData) => {
    setData((prev) => ({ ...prev, ...newData }));
  };
  return (
    <BioContext.Provider value={{ ...data, updateBio }}>
      {children}
    </BioContext.Provider>
  );
};
