import { onAuthStateChanged } from "https://www.gstatic.com/firebasejs/10.1.0/firebase-auth.js";
import { auth } from "./firebase.js";
import "./formRegistro.js";
import "./formIniciarSesion.js";
import "./app.js";

onAuthStateChanged(auth, async (user)=>{
    if (user) {
        console.log("Usuario autenticado:", user.email);
    } else {
        console.log("No hay usuario autenticado");
    }
})
