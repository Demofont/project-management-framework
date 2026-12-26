import { BrowserRouter, Route, Routes } from "react-router-dom";
import Home from "./Home.jsx";
import DesignNodeCanvas from "./designnode/DesignNodeCanvas.jsx";
import CanvasRoute from "./canvas/LiveCanvas.jsx";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/design" element={<DesignNodeCanvas />} />
        <Route path="/canvas/:canvasId?" element={<CanvasRoute />} />
        <Route path="*" element={<Home />} />
      </Routes>
    </BrowserRouter>
  );
}
