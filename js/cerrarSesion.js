import { signOut } from "https://www.gstatic.com/firebasejs/10.7.0/firebase-auth.js";
import { auth } from "./firebase.js";

const menuCerrarSesion = document.getElementById("menuCerrarSesion");

if (menuCerrarSesion) {
	menuCerrarSesion.addEventListener('click', async () => {
		try {
			await signOut(auth);
			console.log("Se cerró la sesión");
			Toastify({
				text: "Sesión cerrada correctamente",
				duration: 3000,
				gravity: 'bottom',
				position: 'right',
				style: { background: '#113057', color: '#fff' }
			}).showToast();
		} catch (error) {
			console.log("Error al cerrar sesión:", error.code);
			Toastify({
				text: "Error al cerrar sesión: " + error.code,
				duration: 3000,
				gravity: 'bottom',
				position: 'right',
				style: { background: '#FF4136' }
			}).showToast();
		}
	});
}
