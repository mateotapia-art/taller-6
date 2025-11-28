function cargarListado() {
    const tbody = document.querySelector("#tabla tbody")
    tbody.innerHTML = ""
    const mascotas = JSON.parse(localStorage.getItem("mascotas") || "[]")
    const dueños = JSON.parse(localStorage.getItem("dueños") || "[]")

    mascotas.forEach(m => {
        const dueño = dueños.find(d => d.id === m.dueñoId)
        const nombreDueño = dueño ? dueño.nombre : "Sin dueño"

        const tr = document.createElement("tr")
        tr.innerHTML = `
            <td>${nombreDueño}</td>
            <td>${m.nombre}</td>
            <td>${m.tipo}</td>
            <td>${m.fechaNac}</td>
        `;
        tbody.appendChild(tr)
    });
}

cargarListado()