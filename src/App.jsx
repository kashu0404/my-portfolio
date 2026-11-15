import { useEffect } from "react";
import { Routes, Route, Navigate, useLocation } from "react-router-dom";

import About from "./pages/About";
import Experience from "./pages/Experience";
import Projects from "./pages/Projects";
import OnTheSide from "./pages/OnTheSide";

// Start every page at the top when you switch books.
function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

export default function App() {
  return (
    <>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<About />} />
        <Route path="/about" element={<Navigate to="/" replace />} />
        <Route path="/experience" element={<Experience />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/on-the-side" element={<OnTheSide />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </>
  );
}
