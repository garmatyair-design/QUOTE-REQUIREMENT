// ========== UTILIDADES ==========
function getSelectedOptions(select) {
    return [...select.selectedOptions].map(o => o.value);
}

function saveToLocal(data) {
    const current = JSON.parse(localStorage.getItem("cotizaciones") || "[]");
    current.push(data);
    localStorage.setItem("cotizaciones", JSON.stringify(current));
}

function loadHistorial() {
    const body = document.getElementById("historialBody");
    body.innerHTML = "";

    const cotizaciones = JSON.parse(localStorage.getItem("cotizaciones") || "[]");

    cotizaciones.forEach((c, i) => {
        const row = document.createElement("tr");

        row.innerHTML = `
            <td>${c.fecha}</td>
            <td>${c.cliente}</td>
            <td>${c.proyecto}</td>
            <td>
                <select data-index="${i}" class="asignadoSel">
                    <option ${c.asignado === "No" ? "selected" : ""}>No</option>
                    <option ${c.asignado === "Sí" ? "selected" : ""}>Sí</option>
                </select>
            </td>
            <td><input data-index="${i}" class="numProyInp" value="${c.numProyecto || ""}"></td>
            <td><button onclick="deleteCot(${i})">Eliminar</button></td>
        `;

        body.appendChild(row);
    });
}

function deleteCot(i) {
    const all = JSON.parse(localStorage.getItem("cotizaciones") || "[]");
    all.splice(i, 1);
    localStorage.setItem("cotizaciones", JSON.stringify(all));
    loadHistorial();
}

// Guardar cambios dinámicos
document.addEventListener("change", e => {
    const cotizaciones = JSON.parse(localStorage.getItem("cotizaciones") || "[]");

    if (e.target.classList.contains("asignadoSel")) {
        cotizaciones[e.target.dataset.index].asignado = e.target.value;
    }

    if (e.target.classList.contains("numProyInp")) {
        cotizaciones[e.target.dataset.index].numProyecto = e.target.value;
    }

    localStorage.setItem("cotizaciones", JSON.stringify(cotizaciones));
});

// ========== GENERAR WORD ==========
function generarWord(data) {
    let docContent =
`Solicitud de Cotización

Fecha de entrega: ${data.fecha}
Cliente: ${data.cliente}
Tipo de Cotización: ${data.tipo}

Proyecto: ${data.proyecto}
Ubicación: ${data.ubicacion}
Sistema: ${data.sistema}

Posiciones: ${data.posiciones}
Acabados: ${data.acabados}

Peso de tarima: ${data.peso}
Medidas de tarima: ${data.medidas}

Montacargas: ${data.montacargas}

Accesorios:
${data.accesorios.join(", ")}

Adicionales:
${data.adicionales.join(", ")}

Comentarios:
${data.comentarios}
`;

    const blob = new Blob([docContent], { type: "application/msword" });
    const url = URL.createObjectURL(blob);

    const a = document.createElement("a");
    a.href = url;
    a.download = `Cotización_${data.cliente}_${Date.now()}.doc`;
    a.click();
}

// ========== GUARDAR FORMULARIO ==========
document.getElementById("GuardarCot").onclick = () => {

    const data = {
        fecha: fecha.value,
        cliente: cliente.value,
        tipo: tipo.value,
        proyecto: proyecto.value,
        ubicacion: ubicacion.value,
        sistema: sistema.value,
        posiciones: posiciones.value,
        acabados: acabados.value,
        peso: peso.value,
        medidas: medidas.value,
        montacargas: montacargas.value,
        accesorios: getSelectedOptions(accesorios),
        adicionales: getSelectedOptions(adicionales),
        comentarios: comentarios.value,
        asignado: "No",
        numProyecto: ""
    };

    saveToLocal(data);
    generarWord(data);
    loadHistorial();
};

// Inicializar
loadHistorial();
