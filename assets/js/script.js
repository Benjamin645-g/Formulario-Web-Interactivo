document.getElementById("Formulario").addEventListener("submit", function(e) {
    e.preventDefault(); 

    let nombre = document.getElementById("nombre").value.trim();
    let apellido = document.getElementById("apellido").value.trim();
    let correo = document.getElementById("correo").value.trim();
    let clave = document.getElementById("password").value.trim(); 
    let fecha = document.getElementById("fecha").value;
    let carrera = document.getElementById("carrera").value;
    let genero = document.querySelector('input[name="genero"]:checked');
    let acepto = document.getElementById("terminos").checked;

if(nombre && apellido && correo && clave && fecha && carrera && genero && acepto){
    alert("Los datos fueron enviados correctamente");
} else {
    alert("Debes completar todos los datos");
}
});

