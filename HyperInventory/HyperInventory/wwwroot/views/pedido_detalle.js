// URL base de la API
const API_URL = "https://localhost:7214/api/Pedido_Detalle";

// ==================================================
// CARGAR TODOS LOS DETALLES AL INICIAR
// ==================================================
document.addEventListener("DOMContentLoaded", function () {
    cargarPedidoDetalles();
});

// ==================================================
// FUNCIÓN: CARGAR PEDIDO DETALLES
// ==================================================
async function cargarPedidoDetalles() {
    try {
        const response = await fetch(API_URL);

        if (!response.ok) {
            throw new Error("Error al cargar detalles de pedido");
        }

        const detalles = await response.json();
        mostrarPedidoDetalles(detalles);

    } catch (error) {
        console.error("Error:", error);
        alert("No se pudieron cargar los detalles de pedido");
    }
}

// ==================================================
// FUNCIÓN: MOSTRAR DETALLES EN LA TABLA
// ==================================================
function mostrarPedidoDetalles(detalles) {
    const tbody = document.getElementById("tablaPedidoDetalle");
    tbody.innerHTML = "";

    if (detalles.length === 0) {
        tbody.innerHTML = `
            <tr>
                <td colspan="6" class="text-center">No hay detalles de pedido registrados</td>
            </tr>
        `;
        return;
    }

    detalles.forEach(det => {
        const tr = document.createElement("tr");
        tr.innerHTML = `
            <td>${det.id_pedido_detalle}</td>
            <td>${det.id_pedido || "N/A"}</td>
            <td>${det.id_producto || "N/A"}</td>
            <td>${det.cantidad_pedido_detalle}</td>
            <td>$${det.precio_pedido_detalle.toFixed(2)}</td>
            <td>
                <button class="btn btn-sm btn-warning" onclick='editarDetalle(
                    ${det.id_pedido_detalle},
                    ${det.id_pedido},
                    ${det.id_producto},
                    ${det.cantidad_pedido_detalle},
                    ${det.precio_pedido_detalle}
                )'>✏️</button>
                
                <button class="btn btn-sm btn-danger" onclick="eliminarDetalle(${det.id_pedido_detalle})">🗑️</button>
            </td>
        `;
        tbody.appendChild(tr);
    });
}

// ==================================================
// CREAR NUEVO DETALLE
// ==================================================
document.getElementById("formNuevo").addEventListener("submit", async function (e) {
    e.preventDefault();

    const formData = new FormData(e.target);
    const nuevoDetalle = {
        id_pedido: parseInt(formData.get("id_pedido")),
        id_producto: parseInt(formData.get("id_producto")),
        cantidad_pedido_detalle: parseInt(formData.get("cantidad_pedido_detalle")),
        precio_pedido_detalle: parseFloat(formData.get("precio_pedido_detalle"))
    };

    try {
        const response = await fetch(API_URL, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(nuevoDetalle)
        });

        if (!response.ok) {
            const error = await response.json();
            throw new Error(error.title || error || "Error al crear detalle");
        }

        // Cerrar modal
        const modal = bootstrap.Modal.getInstance(document.getElementById("modalNuevo"));
        modal.hide();

        // Limpiar formulario
        e.target.reset();

        // Recargar tabla
        cargarPedidoDetalles();

        alert("✅ Detalle de pedido creado exitosamente");

    } catch (error) {
        console.error("Error:", error);
        alert("❌ Error: " + error.message);
    }
});

// ==================================================
// ACTUALIZAR DETALLE
// ==================================================
document.getElementById("btnActualizar").addEventListener("click", async function () {
    const id = parseInt(document.getElementById("editId").value);
    const detalleActualizado = {
        id_pedido_detalle: id,
        id_pedido: parseInt(document.getElementById("editIdPedido").value),
        id_producto: parseInt(document.getElementById("editIdProducto").value),
        cantidad_pedido_detalle: parseInt(document.getElementById("editCantidad").value),
        precio_pedido_detalle: parseFloat(document.getElementById("editPrecio").value)
    };

    try {
        const response = await fetch(`${API_URL}/${id}`, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(detalleActualizado)
        });

        if (!response.ok) {
            const error = await response.json();
            throw new Error(error.title || error || "Error al actualizar detalle");
        }

        // Cerrar modal
        const modal = bootstrap.Modal.getInstance(document.getElementById("modalEditar"));
        modal.hide();

        // Recargar tabla
        cargarPedidoDetalles();

        alert("✅ Detalle de pedido actualizado exitosamente");

    } catch (error) {
        console.error("Error:", error);
        alert("❌ Error: " + error.message);
    }
});

// ==================================================
// ELIMINAR DETALLE
// ==================================================
async function eliminarDetalle(id) {
    if (!confirm("¿Estás seguro de eliminar este detalle de pedido?")) {
        return;
    }

    try {
        const response = await fetch(`${API_URL}/${id}`, {
            method: "DELETE"
        });

        if (!response.ok) {
            throw new Error("Error al eliminar detalle");
        }

        cargarPedidoDetalles();
        alert("✅ Detalle de pedido eliminado exitosamente");

    } catch (error) {
        console.error("Error:", error);
        alert("❌ Error al eliminar: " + error.message);
    }
}

// ==================================================
// BUSCAR DETALLE
// ==================================================
document.getElementById("btnBuscar").addEventListener("click", async function () {
    const busqueda = document.getElementById("inputBuscar").value.trim();

    if (!busqueda) {
        alert("Por favor ingresa un término de búsqueda");
        return;
    }

    try {
        const response = await fetch(`${API_URL}/buscar?buscar=${encodeURIComponent(busqueda)}`);

        if (!response.ok) {
            throw new Error("Error al buscar detalles");
        }

        const detalles = await response.json();

        // Cerrar modal de búsqueda
        const modal = bootstrap.Modal.getInstance(document.getElementById("modalBuscar"));
        modal.hide();

        // Mostrar resultados
        mostrarPedidoDetalles(detalles);

        if (detalles.length === 0) {
            alert("No se encontraron detalles con ese criterio");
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
        cargarPedidoDetalles();
    }
});