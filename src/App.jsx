import { BrowserRouter, Routes, Route } from "react-router-dom";
import LockPage from "./pages/LockPage";
import Wrong from "./pages/Wrong";
import HomePage from "./pages/HomePage";
import ForYou from "./pages/ForYou";
import Music from "./pages/Music";
import Gallery from "./pages/Gallery";
import Flowers from "./pages/Flowers";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LockPage />} />
        <Route path="/home" element={<HomePage />} />
        <Route path="/wrong" element={<Wrong />} />
        <Route path="/foryou" element={<ForYou />} />
        <Route path="/music" element={<Music />} />
        <Route path="/gallery" element={<Gallery />} />
        <Route path="/flowers" element={<Flowers />} />
      </Routes>
    </BrowserRouter>
  );
}
