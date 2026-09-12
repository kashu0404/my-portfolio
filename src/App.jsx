import { Routes, Route } from "react-router-dom";
import "./theme.css";

import ScrollProgress from "./components/ScrollProgress";
import XPBar from "./components/XPBar";
import Home from "./pages/Home";
import Work from "./pages/Work";
import Projects from "./pages/Projects";
import About from "./pages/About";

function App() {
  return (
    <>
      <ScrollProgress />
      <XPBar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/work" element={<Work />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/about" element={<About />} />
      </Routes>
    </>
  );
}

export default App;
