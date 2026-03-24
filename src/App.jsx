import "./App.css";

import { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

export default function Providers({ children }) {
  useEffect(() => {
    AOS.init({
      duration: 800,
      once: true,
      easing: "ease-out-cubic",
      disable: "mobile",
    });
  }, []);

  return children;
}

function App() {
  return <AppRoutes />;
}
