import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom"; // ✅ import Router
import AppRoutes from "./routes/AppRoutes"; // your file
import { DataProvider } from "./admin/context/DataContext";
import { ToastProvider } from "./admin/context/ToastContext";
import SplashScreen from "./components/SplashScreen";
import "./index.css"; // tailwind import if you use it

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <BrowserRouter>
      <ToastProvider>
        <DataProvider>
          {/* <SplashScreen duration={2000}> */}
          <AppRoutes />
          {/* </SplashScreen> */}
        </DataProvider>
      </ToastProvider>
    </BrowserRouter>
  </React.StrictMode>,
);
