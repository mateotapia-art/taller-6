const nombreLocalStore = "dueños"

function guardarDueño() {
    let dueños = JSON.parse(localStorage.getItem(nombreLocalStore) || "[]")
    if (dueños.find(d => d.id === idDueño.value)) return alert("Identificación ya existe")
    
    const dueño = {
        id: idDueño.value,
        nombre: nombreDueño.value.trim(),
         email: email.value,
        telefono: telefono.value,
        direccion: direccion.value
    }
    dueños.push(dueño);
    localStorage.setItem(nombreLocalStore, JSON.stringify(dueños))
    alert("Dueño registrado exitosamente")
    limpiarDueño()
    
}

function actualizarDueño() {
    let dueños = JSON.parse(localStorage.getItem(nombreLocalStore) || "[]")
    const indice = dueños.findIndex(d => d.id === idDueño.value);
    if (indice === -1) return alert("Dueño no encontrado")
    
    dueños[indice].nombre = nombreDueño.value.trim()
    dueños[indice].email = email.value
    dueños[indice].telefono = telefono.value
    dueños[indice].direccion = direccion.value
    localStorage.setItem(nombreLocalStore, JSON.stringify(dueños))
    alert("Dueño actualizado exitosamente")
    limpiarDueño()
}

function eliminarDueño() {
    let dueños = JSON.parse(localStorage.getItem(nombreLocalStore) || "[]")
    const indice = dueños.findIndex(d => d.id === idDueño.value)
    if (indice === -1) return alert("Dueño no encontrado")
    
    if (confirm("¿Eliminar este dueño y todas sus mascotas?")) {
        dueños.splice(indice, 1)
        localStorage.setItem(nombreLocalStore, JSON.stringify(dueños))
        let mascotas = JSON.parse(localStorage.getItem("mascotas") || "[]")
        mascotas = mascotas.filter(m => m.dueñoId !== idDueño.value)
        localStorage.setItem("mascotas", JSON.stringify(mascotas))
        alert("Dueño y sus mascotas eliminados")
        limpiarDueño()
    }
}

function consultarDueño() {
    const dueños = JSON.parse(localStorage.getItem(nombreLocalStore) || "[]")
    const dueño = dueños.find(d => d.id === idDueño.value)
    if (!dueño) return alert("Dueño no encontrado")
    
    nombreDueño.value = dueño.nombre
    email.value = dueño.email
    telefono.value = dueño.telefono || ""
    direccion.value = dueño.direccion || ""
}

function limpiarDueño() {
    document.getElementById("formDueno").reset()
    idDueño.focus()
}