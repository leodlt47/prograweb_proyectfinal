import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';

import Inicio from './pages/1inicio';
import Biblioteca from './pages/2Biblioteca';

import PlataformaPC from './pages/3.1PlataformaPC';
import PlataformaPS from './pages/3.2PlataformaPS';
import PlataformaXbox from './pages/3.3PlataformaXbox';
import PlataformaNintendo from './pages/3.4PlataformaNintendo';

import GeneroAccion from './pages/4.1GeneroAccion';
import GeneroRPG from './pages/4.2GeneroRPG';
import GeneroDeportes from './pages/4.3GeneroDeportes';
import GeneroTerror from './pages/4.4GeneroTerror';

import Perfil from './pages/5Perfil(login)';
import ComunidadForo from './pages/6.1ComunidadForo';
import ComunidadEventos from './pages/6.2ComunidadEventos';
import Accesorios from './pages/7Accesorios';

function App() {
  return (
    <>
      <Navbar />
      <Routes>
        {/* 1. Inicio y Biblioteca */}
        <Route path="/" element={<Inicio />} />
        <Route path="/biblioteca" element={<Biblioteca />} />

        {/* 2. Tienda -> Plataformas (4) */}
        <Route path="/plataformas/pc" element={<PlataformaPC />} />
        <Route path="/plataformas/playstation" element={<PlataformaPS />} />
        <Route path="/plataformas/xbox" element={<PlataformaXbox />} />
        <Route path="/plataformas/nintendo" element={<PlataformaNintendo />} />

        {/* 3. Tienda -> Géneros (4) */}
        <Route path="/generos/accion" element={<GeneroAccion />} />
        <Route path="/generos/rpg" element={<GeneroRPG />} />
        <Route path="/generos/deportes" element={<GeneroDeportes />} />
        <Route path="/generos/terror" element={<GeneroTerror />} />

        {/* 4. Perfil, Comunidad (2) y Accesorios (1) */}
        <Route path="/perfil" element={<Perfil />} />
        <Route path="/comunidad/foro" element={<ComunidadForo />} />
        <Route path="/comunidad/eventos" element={<ComunidadEventos />} />
        <Route path="/accesorios" element={<Accesorios />} />
      </Routes>
    </>
  );
}

export default App;