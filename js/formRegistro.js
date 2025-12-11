import { auth } from "./firebase.js";
import { createUserWithEmailAndPassword } from "https://www.gstatic.com/firebasejs/10.1.0/firebase-auth.js";
import { sendEmailVerification } from "https://www.gstatic.com/firebasejs/10.1.0/firebase-auth.js";

const formRegistro=document.getElementById("registroForm");


//configuramos la escucha del evento submit, para que se ejecute el siguiente código
formRegistro.addEventListener("submit",async (e)=>{
    e.preventDefault();
    const email=formRegistro['txtEmailRegistro'].value;
    const password=formRegistro['txtPasswordRegistro'].value;
    try {
        //creamos el usuario
        const userCredential = await createUserWithEmailAndPassword(auth, email, password);
        console.log("Usuario creado exitosamente:", userCredential.user);
        // Enviar email de verificación
        await sendEmailVerification(userCredential.user);
        Toastify({
            text: "¡Registro exitoso! Revisa tu correo para verificar tu cuenta antes de iniciar sesión.",
            duration: 4000,
            gravity: 'bottom',
            position: 'right',
            style: { background: '#28a745' }
        }).showToast();
        formRegistro.reset();
        const ventanaRegistro=document.getElementById('registrarseModal');
        const modal=bootstrap.Modal.getInstance(ventanaRegistro);
        setTimeout(() => modal.hide(), 1000);
    } catch (error) {
        console.log(error.code);
        Toastify({
            text: "Ocurrió un error:"+error.code,
            duration: 3000,
            gravity: 'bottom',
            position: 'right',
            style: { background: '#FF4136' }
        }).showToast();
    }
    

})