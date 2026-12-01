import { Routes, Route } from 'react-router-dom';

import Navbar from './components/Navbar';
import Footer from './components/Footer';
import { CarritoProvider } from './components/CarritoContext';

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
import Accesorios from './pages/6.3Accesorios';

function App() {
	return (
		<CarritoProvider>
			<Navbar />
			<main>
				<Routes>
					<Route path="/" element={<Inicio />} />
					<Route path="/biblioteca" element={<Biblioteca />} />

					<Route path="/plataformas/pc" element={<PlataformaPC />} />
					<Route path="/plataformas/playstation" element={<PlataformaPS />} />
					<Route path="/plataformas/xbox" element={<PlataformaXbox />} />
					<Route path="/plataformas/nintendo" element={<PlataformaNintendo />} />

					<Route path="/generos/accion" element={<GeneroAccion />} />
					<Route path="/generos/rpg" element={<GeneroRPG />} />
					<Route path="/generos/deportes" element={<GeneroDeportes />} />
					<Route path="/generos/terror" element={<GeneroTerror />} />

					<Route path="/perfil" element={<Perfil />} />

					<Route path="/comunidad/foro" element={<ComunidadForo />} />
					<Route path="/comunidad/eventos" element={<ComunidadEventos />} />
					<Route path="/comunidad/accesorios" element={<Accesorios />} />
				</Routes>
			</main>
			<Footer />
		</CarritoProvider>
	);
}

export default App;
