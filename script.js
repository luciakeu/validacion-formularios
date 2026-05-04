const submitFunction = (event) => {

    if(!validarFormulario()){
        event.preventDefault();
    } else {
        event.preventDefault();
        alert(
            'Los datos enviados fueron: \n' +
            'Nombre: ' + document.getElementById('nombre').value + '\n' +
            'Apellido: ' + document.getElementById('apellido').value + '\n' +
            'Email: ' + document.getElementById('email').value + '\n' +
            'Edad: ' + document.getElementById('edad').value + '\n' +
            'Actividad: ' + document.getElementById('actividad').value + '\n' +
            'Nivel de estudios: ' + document.getElementById('nivelEstudio').value + '\n'         );
    }
}

document.getElementById("formulario").addEventListener("submit", submitFunction); //Escucha el envío del formulario

function validarFormulario(){

    //Validación de campos de texto

    const camposTexto = document.querySelectorAll("input[type='text']");
    let validacionCorrecta = true;

    camposTexto.forEach(campo => {
        let errorCampo = document.getElementById('error' + campo.id.charAt(0).toUpperCase() + campo.id.slice(1)); //error + id con la primer letra mayúscula
        if(campo.value.length == ' '){
            mostrarError(errorCampo, 'Este campo no puede estar vacío');
            validacionCorrecta = false;
        } else if(campo.value.length > 0  && campo.value.length < 3){
            mostrarError(errorCampo, 'Este campo debe tener al menos 3 caracteres');
            validacionCorrecta = false;
        } else {
            ocultarError(errorCampo);
        }
    })

    //Validación de email

    const email = document.getElementById('email');
    let errorEmail = document.getElementById('errorEmail');
    
    if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value)){ //Este regex valida que el formato del email sea válido
        mostrarError(errorEmail, 'El campo de correo electrónico no puede estar vacío');
        validacionCorrecta = false;
    } else if(email.value.length < 3){
        mostrarError(errorEmail, 'Por favor, ingrese un correo electrónico válido');
        validacionCorrecta = false;
    }else{
        ocultarError(errorEmail);
    }

    //Validación de edad

    const edad = document.getElementById('edad');
    let errorEdad = document.getElementById('errorEdad');
    if(edad.value < 18 || edad.value > 120){
        mostrarError(errorEdad, 'La edad debe ser entre 18 y 120 años');
        validacionCorrecta = false;
    } else {
        ocultarError(errorEdad);
    }

    //Validación de la actividad
    
    const actividad = document.getElementById('actividad');
    const errorActividad = document.getElementById('errorActividad');
    if(actividad.value === ''){
        mostrarError(errorActividad, 'Por favor, seleccione una actividad');
        validacionCorrecta = false;
    } else {
        ocultarError(errorActividad);
    }

    //Validación nivel de estudios

    const nivelEstudio = document.getElementById('nivelEstudio');
    const errorNivelEstudio = document.getElementById('errorNivelEstudio');
    if(nivelEstudio.value === ''){
        mostrarError(errorNivelEstudio, 'Por favor, seleccione un nivel de estudios');
        validacionCorrecta = false;
    } else {
        ocultarError(errorNivelEstudio);
    } 

    //Validación de términos y condiciones

    const aceptoTerminos = document.getElementById('aceptoTerminos');
    const errorAceptoTerminos = document.getElementById('errorAceptoTerminos');
    if(!aceptoTerminos.checked){
        mostrarError(errorAceptoTerminos, 'Debe aceptar los términos y condiciones para continuar');
        validacionCorrecta = false;
    } else {
        ocultarError(errorAceptoTerminos);
    }

    return validacionCorrecta; //Devuele el formulario si todo es true

}

const mostrarError = (elemento, mensaje) => {
    elemento.textContent = mensaje;
    elemento.style.display = 'block';
}

const ocultarError = (elemento) => {
    elemento.textContent = '';
    elemento.style.display = 'none';
}