const nombreLocalStore = "mascotas"

function cargarDueños() {
    const dueños = JSON.parse(localStorage.getItem("dueños") || "[]")
    const select = document.getElementById("duenoId")
    select.innerHTML = '<option value="">Seleccione dueño</option>'
    dueños.forEach(d => {
        const opt = document.createElement("option")
        opt.value = d.id
        opt.textContent = d.nombre
        select.appendChild(opt)
    })
}

function guardarMascota() {
    let mascotas = JSON.parse(localStorage.getItem(nombreLocalStore) || "[]")

    if (mascotas.find(m => m.id === idMascota.value)) {
        return alert("ID de mascota ya existe")
    }
    if (new Date(fechaNac.value) > new Date()) {
        return alert("La fecha de nacimiento no puede ser futura")
    }
    if (!duenoId.value) {
        return alert("Debe seleccionar un dueño")
    }

    const mascota = {
        id: idMascota.value.trim(),
        nombre: nombreMascota.value.trim(),
        tipo: tipo.value,
        fechaNac: fechaNac.value,
        dueñoId: duenoId.value
    }

    mascotas.push(mascota) 
    localStorage.setItem(nombreLocalStore, JSON.stringify(mascotas))

    alert("Mascota registrada exitosamente")
    limpiarMascota()
    if (typeof cargarListado === "function") cargarListado()
}

function actualizarMascota() {
    let mascotas = JSON.parse(localStorage.getItem(nombreLocalStore) || "[]")
    const indice = mascotas.findIndex(m => m.id === idMascota.value)
    if (indice === -1) return alert("Mascota no encontrada")
    if (new Date(fechaNac.value) > new Date()) return alert("Fecha no puede ser futura")

    mascotas[indice].nombre = nombreMascota.value.trim()
    mascotas[indice].tipo = tipo.value
    mascotas[indice].fechaNac = fechaNac.value
    mascotas[indice].dueñoId = duenoId.value

    localStorage.setItem(nombreLocalStore, JSON.stringify(mascotas))
    alert("Mascota actualizada")
    limpiarMascota()
    if (typeof cargarListado === "function") cargarListado()
}

function eliminarMascota() {
    let mascotas = JSON.parse(localStorage.getItem(nombreLocalStore) || "[]")
    const indice = mascotas.findIndex(m => m.id === idMascota.value)
    if (indice === -1) return alert("Mascota no encontrada")

    mascotas.splice(indice, 1)
    localStorage.setItem(nombreLocalStore, JSON.stringify(mascotas))
    alert("Mascota eliminada")
    limpiarMascota()
    if (typeof cargarListado === "function") cargarListado()
}

function consultarMascota() {
    const mascotas = JSON.parse(localStorage.getItem(nombreLocalStore) || "[]")
    const m = mascotas.find(m => m.id === idMascota.value)
    if (!m) return alert("Mascota no encontrada")

    nombreMascota.value = m.nombre
    tipo.value = m.tipo
    fechaNac.value = m.fechaNac
    duenoId.value = m.dueñoId
}

function limpiarMascota() {
    document.getElementById("formMascota").reset()
    cargarDueños()
    idMascota.focus()
}

document.addEventListener("DOMContentLoaded", cargarDueños)