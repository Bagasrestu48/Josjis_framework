import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./navbar/navbar";
import Beranda from "./beranda/beranda";
import TentangKami from "./tentangkami/tentangkami";
import Kontak from "./kontak/kontak";
import Katalog from "./katalog/katalog";
import Login from "./login/login";
import Dasboard from "./dasboard/dasboard";
import Casual from "./casual/casual";
import Sport from "./sport/sport";
import Detail from "./detail/detail";


function App() {
  return (
    <BrowserRouter>
    <Navbar/>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/admin/dashboard" element={<Dasboard />} />
        <Route path="/" element={<Beranda />} />
        <Route path="/katalog" element={<Katalog />} />
        <Route path="/tentang-kami" element={<TentangKami />} />
        <Route path="/kontak" element={<Kontak />} />
        <Route path="/katalog/casual" element={<Casual />} />
         <Route path="/katalog/sport" element={<Sport />} />
        <Route path="/katalog/casual/detail/:id" element={<Detail />} />
        <Route path="/katalog/sport/detail/:id" element={<Detail />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;