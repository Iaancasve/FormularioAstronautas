const form = document.getElementById('formulario')

function marcarCampo(id, valido) {
    const campo = document.getElementById(id)
    if (campo) {
        if (valido) {
            campo.classList.remove("invalido")
            campo.classList.add("valido")
        } else {
            campo.classList.remove("valido")
            campo.classList.add("invalido")
        }
    }
}

function validarContraseña() {
    const password = document.getElementById("password").value
    const passRgex = /^(?=.*[A-Z])(?=.*[a-z])(?=.*\d)(?=.*[@$!%*?&]).{8,}$/
    return passRgex.test(password)
}

function validarFormulario() {
    let todoValido = true

    const nombre = document.getElementById("nombre").value.trim()
    const email = document.getElementById("email").value.trim()
    const edad = parseInt(document.getElementById("edad").value)
    const especialidad = document.querySelector('input[name="especialidad"]:checked')
    const planeta = document.getElementById("planetas").value
    const fechaDespegue = document.getElementById("fecha").value
    const hoy = new Date().toISOString().split("T")
    const condicionFisica = parseInt(document.getElementById("rango").value)
    const expedienteMedico = document.getElementById("archivo").files[0]
    const comentarios = document.getElementById("comentario").value.trim()
    const riesgoMision = document.getElementById("riesgos").checked

    if(nombre.length < 3) {
        marcarCampo("nombre", false)
        alert("El nombre debe tener al menos 3 caracteres")
        todoValido = false
    } else marcarCampo("nombre", true)

    if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        marcarCampo("email", false)
        alert("Correo inválido")
        todoValido = false
    } else marcarCampo("email", true)

    if(!validarContraseña()) {
        marcarCampo("password", false)
        alert("La contraseña debe tener 8 caracteres, mayúscula, número y símbolo especial")
        todoValido = false
    } else marcarCampo("password", true)

    if(isNaN(edad) || edad < 25 || edad > 50) {
        marcarCampo("edad", false)
        alert("La edad debe estar entre 25 y 50 años")
        todoValido = false
    } else marcarCampo("edad", true)

    if(!especialidad) {
        document.querySelectorAll('input[name="especialidad"]').forEach(r => r.classList.add("invalido"))
        alert("Selecciona tu especialidad")
        todoValido = false
    } else {
        document.querySelectorAll('input[name="especialidad"]').forEach(r => {
            r.classList.remove("invalido")
            r.classList.add("valido")
        })
    }

    if(!planeta) {
        marcarCampo("planetas", false)
        alert("Selecciona tu planeta de origen")
        todoValido = false
    } else marcarCampo("planetas", true)

    if(!fechaDespegue || new Date(fechaDespegue) < new Date(hoy)) {
        marcarCampo("fecha", false)
        alert("La fecha de despegue debe ser futura")
        todoValido = false
    } else marcarCampo("fecha", true)

    if(isNaN(condicionFisica) || condicionFisica < 7) {
        marcarCampo("rango", false)
        alert("Tu condición física es insuficiente")
        todoValido = false
    } else marcarCampo("rango", true)

    if(!expedienteMedico || expedienteMedico.type !== "application/pdf") {
        marcarCampo("archivo", false)
        alert("Sube tu expediente médico en PDF")
        todoValido = false
    } else marcarCampo("archivo", true)

    if(comentarios !== "" && comentarios.length < 10) {
        marcarCampo("comentario", false)
        alert("Los comentarios deben tener al menos 10 caracteres si se rellenan")
        todoValido = false
    } else marcarCampo("comentario", true)

    if(!riesgoMision) {
        marcarCampo("riesgos", false)
        alert("Debes aceptar los riesgos de la misión")
        todoValido = false
    } else marcarCampo("riesgos", true)

    return todoValido
}

form.addEventListener('submit', e => {
    e.preventDefault()
    if(validarFormulario()) {
        alert("Formulario enviado correctamente")
        form.reset()
        document.querySelectorAll(".valido, .invalido").forEach(c => c.classList.remove("valido","invalido"))
    }
})
