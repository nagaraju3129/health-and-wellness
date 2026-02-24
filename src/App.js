import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import Resources from "./pages/Resources";
import Programs from "./pages/Programs";
import Support from "./pages/Support";


function App() {
  return (
    <BrowserRouter>

      <Navbar />

      <Routes>
        <Route path="/support" element={<Support />} />
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* VERY IMPORTANT */}
        <Route path="/dashboard" element={<Dashboard />} />

        <Route path="/resources" element={<Resources />} />
        <Route path="/programs" element={<Programs />} />
      </Routes>

    </BrowserRouter>
  );
}

export default App;
