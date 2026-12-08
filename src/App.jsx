import Home from "./pages/Home";
import NavBar from "./components/NavBar";
import Footer from "./components/Footer";
import Boutique from "./pages/Boutique";
import { Routes, Route } from "react-router-dom";

function App() {
  return (
    <>
      <NavBar></NavBar>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/boutique" element={<Boutique />} />
      </Routes>
    </>
  );
}

export default App;
