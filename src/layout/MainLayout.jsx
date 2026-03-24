import { Outlet, NavLink, useLocation } from "react-router-dom";
import { useState, useEffect } from "react";

import { Header } from "../components/Header";
import { Footer } from "../components/Footer";

import Providers from "./providers";
import { useData } from "../admin/context/DataContext";
import { imagePath } from "../components/imagePath";

export default function MainLayout() {
  const { loading: apiLoading } = useData();
  const location = useLocation();
  const [navLoading, setNavLoading] = useState(false);

  useEffect(() => {
    // Show loader on every new page navigation
    setNavLoading(true);
    window.scrollTo(0, 0); // Ensures page starts at top

    // Smooth artificial delay to simulate page data processing
    // and wait for any components to mount
    const timer = setTimeout(() => {
      setNavLoading(false);
    }, 600);

    return () => clearTimeout(timer);
  }, [location.pathname]);

  const showLoader = apiLoading || navLoading;

  return (
    <Providers>
      {showLoader && (
        <div className="fixed inset-0  flex-col gap-2 h-screen w-full flex items-center justify-center bg-white/90 z-99999 backdrop-blur-md transition-opacity duration-300">
          <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-500">Loading...</p>
        </div>
      )}

      <div>
        <Header />
        <main className="flex-1 h-full overflow-y-auto">
          <Outlet />
        </main>
        <Footer />
      </div>
    </Providers>
  );
}
