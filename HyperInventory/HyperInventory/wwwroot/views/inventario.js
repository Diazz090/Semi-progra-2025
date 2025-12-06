// URL base de la API
const API_URL = "https://localhost:7214/api/Inventarios";

// ==================================================
// CARGAR TODOS LOS INVENTARIOS AL INICIAR
// ==================================================
document.addEventListener("DOMContentLoaded", function () {
    cargarInventarios();
});

// ==================================================
// FUNCIÓN: CARGAR INVENTARIOS
// ==================================================
async function cargarInventarios() {
    try {
        const response = await fetch(API_URL);

        if (!response.ok) {
            throw new Error("Error al cargar inventarios");
        }

        const inventarios = await response.json();
        mostrarInventarios(inventarios);

    } catch (error) {
        console.error("Error:", error);
        alert("No se pudieron cargar los inventarios");
    }
}

// ==================================================
// FUNCIÓN: MOSTRAR INVENTARIOS EN LA TABLA
// ==================================================
function mostrarInventarios(inventarios) {
    const tbody = document.getElementById("tablaInventario");
    tbody.innerHTML = "";

    if (inventarios.length === 0) {
        tbody.innerHTML = `
            <tr>
                <td colspan="6" class="text-center">No hay registros de inventario</td>
            </tr>
        `;
        return;
    }

    inventarios.forEach(inv => {
        const tr = document.createElement("tr");
        tr.innerHTML = `
            <td>${inv.id_inventario}</td>
            <td>${inv.id_producto || "N/A"}</td>
            <td>${inv.cantidad_inventario}</td>
            <td>${inv.ubicacion_inventario}</td>
            <td>${inv.id_sucursal || "N/A"}</td>
            <td>
                <button class="btn btn-sm btn-warning" onclick='editarInventario(
                    ${inv.id_inventario},
                    ${inv.id_producto},
                    ${inv.cantidad_inventario},
                    "${inv.ubicacion_inventario}",
                    ${inv.id_sucursal}
                )'>✏️</button>
                
                <button class="btn btn-sm btn-danger" onclick="eliminarInventario(${inv.id_inventario})">🗑️</button>
            </td>
        `;
        tbody.appendChild(tr);
    });
}

// ==================================================
// CREAR NUEVO INVENTARIO
// ==================================================
document.getElementById("formNuevo").addEventListener("submit", async function (e) {
    e.preventDefault();

    const formData = new FormData(e.target);
    const nuevoInventario = {
        id_producto: parseInt(formData.get("id_producto")),
        cantidad_inventario: parseInt(formData.get("cantidad_inventario")),
        ubicacion_inventario: formData.get("ubicacion_inventario"),
        id_sucursal: parseInt(formData.get("id_sucursal"))
    };

    try {
        const response = await fetch(API_URL, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(nuevoInventario)
        });

        if (!response.ok) {
            const error = await response.json();
            throw new Error(error.title || error || "Error al crear inventario");
        }

        // Cerrar modal
        const modal = bootstrap.Modal.getInstance(document.getElementById("modalNuevo"));
        modal.hide();

        // Limpiar formulario
        e.target.reset();

        // Recargar tabla
        cargarInventarios();

        alert("✅ Inventario creado exitosamente");

    } catch (error) {
        console.error("Error:", error);
        alert("❌ Error: " + error.message);
    }
});

// ==================================================
// ACTUALIZAR INVENTARIO
// ==================================================
document.querySelector("#modalEditar .btn-warning").addEventListener("click", async function () {
    const id = parseInt(document.getElementById("editId").value);
    const inventarioActualizado = {
        id_inventario: id,
        id_producto: parseInt(document.getElementById("editProducto").value),
        cantidad_inventario: parseInt(document.getElementById("editCantidad").value),
        ubicacion_inventario: document.getElementById("editUbicacion").value,
        id_sucursal: parseInt(document.getElementById("editSucursal").value)
    };

    try {
        const response = await fetch(`${API_URL}/${id}`, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(inventarioActualizado)
        });

        if (!response.ok) {
            const error = await response.json();
            throw new Error(error.title || error || "Error al actualizar inventario");
        }

        // Cerrar modal
        const modal = bootstrap.Modal.getInstance(document.getElementById("modalEditar"));
        modal.hide();

        // Recargar tabla
        cargarInventarios();

        alert("✅ Inventario actualizado exitosamente");

    } catch (error) {
        console.error("Error:", error);
        alert("❌ Error: " + error.message);
    }
});

// ==================================================
// ELIMINAR INVENTARIO
// ==================================================
async function eliminarInventario(id) {
    if (!confirm("¿Estás seguro de eliminar este registro de inventario?")) {
        return;
    }

    try {
        const response = await fetch(`${API_URL}/${id}`, {
            method: "DELETE"
        });

        if (!response.ok) {
            throw new Error("Error al eliminar inventario");
        }

        cargarInventarios();
        alert("✅ Inventario eliminado exitosamente");

    } catch (error) {
        console.error("Error:", error);
        alert("❌ Error al eliminar: " + error.message);
    }
}

// ==================================================
// BUSCAR INVENTARIO
// ==================================================
document.querySelector("#modalBuscar .btn-primary").addEventListener("click", async function () {
    const busqueda = document.getElementById("inputBuscar").value.trim();

    if (!busqueda) {
        alert("Por favor ingresa un término de búsqueda");
        return;
    }

    try {
        const response = await fetch(`${API_URL}/buscar?buscar=${encodeURIComponent(busqueda)}`);

        if (!response.ok) {
            throw new Error("Error al buscar inventarios");
        }

        const inventarios = await response.json();

        // Cerrar modal de búsqueda
        const modal = bootstrap.Modal.getInstance(document.getElementById("modalBuscar"));
        modal.hide();

        // Mostrar resultados
        mostrarInventarios(inventarios);

        if (inventarios.length === 0) {
            alert("No se encontraron inventarios con ese criterio");
        }

    } catch (error) {
        console.error("Error:", error);
        alert("❌ Error al buscar: " + error.message);
    }
});

// ==================================================
// LIMPIAR BÚSQUEDA (Mostrar todos)
// ==================================================
document.getElementById("inputBuscar").addEventListener("input", function () {
    if (this.value === "") {
        cargarInventarios();
    }
});