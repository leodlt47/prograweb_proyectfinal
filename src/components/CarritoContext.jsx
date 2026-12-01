import { createContext, useContext, useEffect, useRef, useState } from 'react';

const CarritoContext = createContext(null);

export function CarritoProvider({ children }) {
	const [carrito, setCarrito] = useState(() => {
		try {
			const guardado = localStorage.getItem('carritoPixelVault');
			return guardado ? JSON.parse(guardado) : [];
		} catch {
			return [];
		}
	});

	const [mensaje, setMensaje] = useState('');
	const [tipoMensaje, setTipoMensaje] = useState('success');
	const temporizador = useRef(null);

	useEffect(() => {
		localStorage.setItem('carritoPixelVault', JSON.stringify(carrito));
	}, [carrito]);

	useEffect(() => {
		return () => clearTimeout(temporizador.current);
	}, []);

	const mostrarNotificacion = (texto, tipo = 'success') => {
		setMensaje(texto);
		setTipoMensaje(tipo);
		clearTimeout(temporizador.current);

		temporizador.current = setTimeout(() => {
			setMensaje('');
		}, 3000);
	};

	const agregarAlCarrito = (juego, categoria) => {
		if (!juego || juego.id === undefined || !juego.nombre) {
			mostrarNotificacion('No se pudo añadir este producto.', 'error');
			return;
		}

		const existente = carrito.some(
			(item) => item.id === juego.id && item.categoria === categoria
		);

		if (existente) {
			mostrarNotificacion(`${juego.nombre} ya está en tu carrito.`, 'warning');
			return;
		}

		const nuevoProducto = {
			id: juego.id,
			nombre: juego.nombre,
			precio: juego.precio ?? 0,
			imagen: juego.imagen ?? '',
			categoria,
			cantidad: 1
		};

		setCarrito((actual) => [...actual, nuevoProducto]);
		mostrarNotificacion(`${juego.nombre} se añadió al carrito.`);
	};

	return (
		<CarritoContext.Provider value={{ carrito, agregarAlCarrito }}>
			{children}
			{mensaje && (
				<div className={`alerta-carrito ${tipoMensaje}`}>
					<span className="icono-alerta">
						{tipoMensaje === 'success' ? '✓' : tipoMensaje === 'warning' ? '!' : '×'}
					</span>
					<span>{mensaje}</span>
				</div>
			)}
		</CarritoContext.Provider>
	);
}

export function useCarrito() {
	const contexto = useContext(CarritoContext);

	if (!contexto) {
		throw new Error('useCarrito debe utilizarse dentro de CarritoProvider.');
	}

	return contexto;
}
