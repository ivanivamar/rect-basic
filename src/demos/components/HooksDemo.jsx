import { useEffect, useRef, useState } from "react";
import { apiUrl, appName } from "../../config.js";
import "./HooksDemo.css";

function HooksDemo() {
	const [count, setCount] = useState(0);
	const [text, setText] = useState("");
	const inputRef = useRef(null);

	useEffect(() => {
		const previousTitle = document.title;
		document.title = `Contador: ${count} | ${appName}`;

		return () => {
			document.title = previousTitle;
		};
	}, [count]);

	return (
		<section className="hooks-demo" aria-labelledby="hooks-title">
			<div className="intro">
				<p className="eyebrow">Aprende React</p>
				<h1 id="hooks-title">Ejemplo de hooks</h1>
				<p>
					Prueba el contador, escribe un mensaje y observa el título
					de la pestaña.
				</p>
			</div>

			<div className="hooks-panel">
				<h2>Contador</h2>
				<p aria-live="polite">Valor: {count}</p>
				<div className="hooks-actions">
					<button
						type="button"
						onClick={() => setCount((current) => current - 1)}
					>
						Disminuir
					</button>
					<button
						type="button"
						onClick={() => setCount((current) => current + 1)}
					>
						Aumentar
					</button>
				</div>

				<label htmlFor="hooks-message">Mensaje</label>
				<input
					id="hooks-message"
					ref={inputRef}
					value={text}
					onChange={(event) => setText(event.target.value)}
				/>
				<button type="button" onClick={() => inputRef.current.focus()}>
					Enfocar mensaje
				</button>
				<p>Texto escrito: {text}</p>
			</div>

			<div className="hooks-explanation">
				<h2>¿Qué hace cada hook?</h2>
				<ul>
					<li>
						<strong>useState</strong> guarda el contador y el texto;
						sus cambios actualizan la vista.
					</li>
					<li>
						<strong>useEffect</strong> sincroniza el título de la
						pestaña con el contador y lo restaura al salir.
					</li>
					<li>
						<strong>useRef</strong> conserva una referencia al campo
						para enfocarlo al pulsar el botón.
					</li>
				</ul>
			</div>

			<div className="hooks-explanation">
				<h2>Configuración de la aplicación</h2>
				<p><strong>Nombre:</strong> {appName}</p>
				<p className="config-value"><strong>URL de la API:</strong> {apiUrl}</p>
			</div>
		</section>
	);
}

export default HooksDemo;
