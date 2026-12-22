import { useState } from "react";
import { Link, Navigate, Route, Routes, useLocation, useNavigate } from "react-router-dom";
import Header from "./Header.jsx";
import LoginForm from "../auth/components/LoginForm.jsx";
import HooksDemo from "../demos/components/HooksDemo.jsx";
import HeroDetail from "../heroes/components/HeroDetail.jsx";
import HeroForm from "../heroes/components/HeroForm.jsx";
import HeroList from "../heroes/components/HeroList.jsx";
import { heroes as initialHeroes } from "../heroes/data/heroes.js";
import HeroService from "../heroes/services/HeroService.js";
import TodoApp from "../todos/components/TodoApp.jsx";
import "./App.css";

function App() {
	const [isAuthenticated, setIsAuthenticated] = useState(false);
	const [heroService] = useState(() => new HeroService(initialHeroes));
	const [heroes, setHeroes] = useState(() => heroService.list());
	const [heroStatus, setHeroStatus] = useState(null);
	const location = useLocation();
	const navigate = useNavigate();

	function createHero(data) {
		try {
			const hero = heroService.create(data);
			setHeroes(heroService.list());
			setHeroStatus({ type: "success", message: `${hero.name} se ha creado correctamente.` });
			return { ok: true };
		} catch (error) {
			setHeroStatus(null);
			return { ok: false, message: error instanceof Error ? error.message : "No se ha podido crear el héroe." };
		}
	}

	function deleteHero(id) {
		try {
			heroService.delete(id);
			setHeroes(heroService.list());
			setHeroStatus({ type: "success", message: "Héroe eliminado correctamente." });
		} catch (error) {
			setHeroStatus({ type: "error", message: error instanceof Error ? error.message : "No se ha podido eliminar el héroe." });
		}
	}

	const heroNotice = heroStatus && (
		<p className={heroStatus.type === "error" ? "notice notice--error" : "notice"} role={heroStatus.type === "error" ? "alert" : "status"}>
			{heroStatus.message}
		</p>
	);

	return (
		<>
			<Header
				isAuthenticated={isAuthenticated}
				onSignOut={() => setIsAuthenticated(false)}
			/>

			<main className="main-content">
				<Routes>
					<Route
						path="/"
						element={
							<>
								{location.state?.fromAdmin && (
									<p className="notice" role="status">
										{isAuthenticated
											? "Sesión iniciada. Ya puedes acceder a Administración."
											: "Inicia sesión para acceder a Administración. Te hemos redirigido al inicio."}
									</p>
								)}
								<div className="intro">
									<p className="eyebrow">Conoce al equipo</p>
									<h1>Héroes extraordinarios</h1>
									<p>
										Grandes poderes, historias únicas y una
										misión en común: ayudar a los demás.
									</p>
								</div>
								{heroNotice}
								<HeroList heroes={heroes} onDelete={deleteHero} />
							</>
						}
					/>
					<Route
						path="/heroes"
						element={
							<>
								<div className="intro">
									<p className="eyebrow">El equipo</p>
									<h1>Todos los héroes</h1>
									<p>
										Descubre sus poderes y conoce sus
										historias.
									</p>
								</div>
								<HeroForm onCreate={createHero} />
								{heroNotice}
								<HeroList heroes={heroes} onDelete={deleteHero} />
							</>
						}
					/>
					<Route
						path="/detalle/:id"
						element={<HeroDetail heroes={heroes} />}
					/>
					<Route path="/tareas" element={<TodoApp />} />
					<Route path="/hooks" element={<HooksDemo />} />
					<Route
						path="/login"
						element={
							<LoginForm
								onSignIn={() => {
									setIsAuthenticated(true);
									navigate("/admin", { replace: true });
								}}
							/>
						}
					/>
					<Route
						path="/admin"
						element={
							isAuthenticated ? (
								<div className="intro">
									<p className="eyebrow">Acceso autorizado</p>
									<h1>Administración</h1>
									<p>
										Has iniciado sesión y puedes acceder a
										esta vista protegida.
									</p>
								</div>
							) : (
								<Navigate
									to="/"
									replace
									state={{ fromAdmin: true }}
								/>
							)
						}
					/>
					<Route
						path="*"
						element={
							<div className="intro">
								<h1>Página no encontrada</h1>
								<p>La página que buscas no existe.</p>
								<Link className="text-link" to="/">
									Volver al inicio
								</Link>
							</div>
						}
					/>
				</Routes>
			</main>
		</>
	);
}

export default App;
