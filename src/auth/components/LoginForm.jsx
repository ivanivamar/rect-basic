import { useState } from "react";
import "./LoginForm.css";

const emptyForm = { name: "", email: "", message: "" };
const minimumMessageLength = 10;

function LoginForm({ onSignIn }) {
	const [form, setForm] = useState(emptyForm);
	const [errors, setErrors] = useState({});

	function handleChange(event) {
		const { name, value } = event.target;
		setForm((current) => ({ ...current, [name]: value }));
		setErrors((current) => ({ ...current, [name]: "" }));
	}

	function handleSubmit(event) {
		event.preventDefault();
		const nextErrors = {};
		const emailInput = event.currentTarget.elements.email;

		if (!form.email.trim()) {
			nextErrors.email = "Introduce tu correo electrónico.";
		} else if (emailInput.validity.typeMismatch) {
			nextErrors.email = "Introduce un correo electrónico válido.";
		}

		if (form.message.trim().length < minimumMessageLength) {
			nextErrors.message = `El mensaje debe tener al menos ${minimumMessageLength} caracteres.`;
		}

		setErrors(nextErrors);
		if (Object.keys(nextErrors).length > 0) {
			return;
		}

		onSignIn();
	}

	function clearForm() {
		setForm(emptyForm);
		setErrors({});
	}

	return (
		<section className="login" aria-labelledby="login-title">
			<div className="intro">
				<p className="eyebrow">Acceso de demostración</p>
				<h1 id="login-title">Iniciar sesión</h1>
				<p>
					Completa el formulario para iniciar una sesión simulada. No
					se envían datos a ningún servidor.
				</p>
			</div>

			<form className="login-form" onSubmit={handleSubmit} noValidate>
				<label htmlFor="login-name">Nombre (opcional)</label>
				<input
					id="login-name"
					name="name"
					value={form.name}
					onChange={handleChange}
					autoComplete="name"
				/>

				<label htmlFor="login-email">Correo electrónico</label>
				<input
					id="login-email"
					name="email"
					type="email"
					value={form.email}
					onChange={handleChange}
					autoComplete="email"
					required
					aria-invalid={Boolean(errors.email)}
					aria-describedby={
						errors.email ? "login-email-error" : undefined
					}
				/>
				{errors.email && (
					<p
						className="login-error"
						id="login-email-error"
						role="alert"
					>
						{errors.email}
					</p>
				)}

				<label htmlFor="login-message">Mensaje</label>
				<textarea
					id="login-message"
					name="message"
					value={form.message}
					onChange={handleChange}
					rows="4"
					required
					aria-invalid={Boolean(errors.message)}
					aria-describedby={
						errors.message
							? "login-message-error"
							: "login-message-hint"
					}
				/>
				<p className="login-hint" id="login-message-hint">
					Mínimo {minimumMessageLength} caracteres, sin contar
					espacios al principio o al final.
				</p>
				{errors.message && (
					<p
						className="login-error"
						id="login-message-error"
						role="alert"
					>
						{errors.message}
					</p>
				)}

				<div className="login-actions">
					<button type="submit">Iniciar sesión</button>
					<button
						type="button"
						className="login-clear"
						onClick={clearForm}
					>
						Limpiar formulario
					</button>
				</div>
			</form>

		</section>
	);
}

export default LoginForm;
