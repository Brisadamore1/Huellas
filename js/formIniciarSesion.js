import { auth } from "./firebase.js";
import { signInWithEmailAndPassword } from "https://www.gstatic.com/firebasejs/10.1.0/firebase-auth.js";

const formIniciarSesion=document.getElementById("iniciarSesionForm");


//configuramos la escucha del evento submit, para que se ejecute el siguiente código
formIniciarSesion.addEventListener("submit",async (e)=>{
    e.preventDefault();
    const email=formIniciarSesion['txtEmailSesion'].value;
    const password=formIniciarSesion['txtPasswordSesion'].value;
    try {
        //inicio de sesión del usuario
        const credencialesUsuario=await signInWithEmailAndPassword(auth, email, password);
        console.log("Usuario inició sesión:", credencialesUsuario.user);
        
        //mostramos mensaje de éxito
        Toastify({
            text: "¡Sesión iniciada exitosamente!",
            duration: 3000,
            gravity: 'bottom',
            position: 'right',
            style: {
                background: '#28a745'
            }
        }).showToast();
        
        //limpiamos el formulario
        formIniciarSesion.reset();
        
        //tomamos la referencia de la ventana modal
        const ventanaIniciarSesion=document.getElementById('iniciarSesionModal');
        const modal=bootstrap.Modal.getInstance(ventanaIniciarSesion);
        
        //ocultamos la ventana
        setTimeout(() => modal.hide(), 1000); 
    } catch (error) {
        console.log(error.code);
        
        Toastify({
            text: "Ocurrió un error:"+error.code,
            duration: 3000,
            gravity: 'bottom',
            position: 'right',
            style: {
                background: '#FF4136'
            }
            }).showToast();

        
    }
    

})