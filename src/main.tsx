import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router";
import { BioProvider } from "./hooks/Contextapijs/index.jsx";
import { LoginProvider } from "./hooks/Contextapijs/loginprovider.jsx";
import "./index.css";
import App from "./App.tsx";

createRoot(document.getElementById("root")!).render(
  <LoginProvider>
    <BioProvider>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </BioProvider>
  </LoginProvider>,
);
