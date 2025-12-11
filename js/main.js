import { onAuthStateChanged } from "https://www.gstatic.com/firebasejs/10.1.0/firebase-auth.js";
import { auth } from "./firebase.js";
import "./formRegistro.js";
import "./formIniciarSesion.js";
import "./app.js";
import "./cerrarSesion.js";

const MenuDesconectado=document.querySelectorAll(".MenuDesconectado");
const MenuConectado=document.querySelectorAll(".MenuConectado");

onAuthStateChanged (auth, async (user)=>{
    if(user){
        if(user.emailVerified){
            MenuDesconectado.forEach(elemento=>elemento.style.display="none");
            MenuConectado.forEach(elemento=>elemento.style.display="block");
        } else {
            MenuDesconectado.forEach(elemento=>elemento.style.display="block");
            MenuConectado.forEach(elemento=>elemento.style.display="none");
        }
    } else {
        MenuDesconectado.forEach(elemento=>elemento.style.display="block");
        MenuConectado.forEach(elemento=>elemento.style.display="none");
    }
})
