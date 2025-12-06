// URL base de la API
const API_URL = "https://localhost:7214/api/Proveedors";

// ==================================================
// CARGAR TODOS LOS PROVEEDORES AL INICIAR
// ==================================================
document.addEventListener("DOMContentLoaded", function () {
    cargarProveedores();
});

// ==================================================
// FUNCIÓN: CARGAR PROVEEDORES
// ==================================================
async function cargarProveedores() {
    try {
        const response = await fetch(API_URL);
        
        if (!response.ok) {
            throw new Error("Error al cargar proveedores");
        }

        const proveedores = await response.json();
        mostrarProveedores(proveedores);

    } catch (error) {
        console.error("Error:", error);
        alert("No se pudieron cargar los proveedores");
    }
}

// ==================================================
// FUNCIÓN: MOSTRAR PROVEEDORES EN LA TABLA
// ==================================================
function mostrarProveedores(proveedores) {
    const tbody = document.getElementById("tablaProveedores");
    tbody.innerHTML = "";

    if (proveedores.length === 0) {
        tbody.innerHTML = `
            <tr>
                <td colspan="7" class="text-center">No hay proveedores registrados</td>
            </tr>
        `;
        return;
    }

    proveedores.forEach(prov => {
        const tr = document.createElement("tr");
        tr.innerHTML = `
            <td>${prov.id_proveedor}</td>
            <td>${prov.nombre_proveedor}</td>
            <td>${prov.contacto_proveedor}</td>
            <td>${prov.telefono_proveedor}</td>
            <td>${prov.email_proveedor}</td>
            <td>${prov.id_sucursal || "N/A"}</td>
            <td>
                <button class="btn btn-sm btn-warning" onclick='editarProveedor(
                    ${prov.id_proveedor},
                    "${prov.nombre_proveedor}",
                    "${prov.contacto_proveedor}",
                    "${prov.telefono_proveedor}",
                    "${prov.email_proveedor}",
                    ${prov.id_sucursal}
                )'>✏️</button>
                
                <button class="btn btn-sm btn-danger" onclick="eliminarProveedor(${prov.id_proveedor})">🗑️</button>
            </td>
        `;
        tbody.appendChild(tr);
    });
}

// ==================================================
// CREAR NUEVO PROVEEDOR
// ==================================================
document.getElementById("formNuevo").addEventListener("submit", async function (e) {
    e.preventDefault();

    const formData = new FormData(e.target);
    const nuevoProveedor = {
        nombre_proveedor: formData.get("nombre_proveedor"),
        contacto_proveedor: formData.get("contacto_proveedor"),
        telefono_proveedor: formData.get("telefono_proveedor"),
        email_proveedor: formData.get("email_proveedor"),
        id_sucursal: parseInt(formData.get("id_sucursal"))
    };

    try {
        const response = await fetch(API_URL, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(nuevoProveedor)
        });

        if (!response.ok) {
            const error = await response.json();
            throw new Error(error.title || "Error al crear proveedor");
        }

        // Cerrar modal
        const modal = bootstrap.Modal.getInstance(document.getElementById("modalNuevo"));
        modal.hide();

        // Limpiar formulario
        e.target.reset();

        // Recargar tabla
        cargarProveedores();

        alert("✅ Proveedor creado exitosamente");

    } catch (error) {
        console.error("Error:", error);
        alert("❌ Error: " + error.message);
    }
});

// ==================================================
// ACTUALIZAR PROVEEDOR
// ==================================================
document.getElementById("btnActualizar").addEventListener("click", async function () {
    const id = parseInt(document.getElementById("editId").value);
    const proveedorActualizado = {
        id_proveedor: id,
        nombre_proveedor: document.getElementById("editNombre").value,
        contacto_proveedor: document.getElementById("editContacto").value,
        telefono_proveedor: document.getElementById("editTelefono").value,
        email_proveedor: document.getElementById("editEmail").value,
        id_sucursal: parseInt(document.getElementById("editSucursal").value)
    };

    try {
        const response = await fetch(`${API_URL}/${id}`, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(proveedorActualizado)
        });

        if (!response.ok) {
            const error = await response.json();
            throw new Error(error.title || "Error al actualizar proveedor");
        }

        // Cerrar modal
        const modal = bootstrap.Modal.getInstance(document.getElementById("modalEditar"));
        modal.hide();

        // Recargar tabla
        cargarProveedores();

        alert("✅ Proveedor actualizado exitosamente");

    } catch (error) {
        console.error("Error:", error);
        alert("❌ Error: " + error.message);
    }
});

// ==================================================
// ELIMINAR PROVEEDOR
// ==================================================
async function eliminarProveedor(id) {
    if (!confirm("¿Estás seguro de eliminar este proveedor?")) {
        return;
    }

    try {
        const response = await fetch(`${API_URL}/${id}`, {
            method: "DELETE"
        });

        if (!response.ok) {
            throw new Error("Error al eliminar proveedor");
        }

        cargarProveedores();
        alert("✅ Proveedor eliminado exitosamente");

    } catch (error) {
        console.error("Error:", error);
        alert("❌ Error al eliminar: " + error.message);
    }
}

// ==================================================
// BUSCAR PROVEEDOR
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
            throw new Error("Error al buscar proveedores");
        }

        const proveedores = await response.json();

        // Cerrar modal de búsqueda
        const modal = bootstrap.Modal.getInstance(document.getElementById("modalBuscar"));
        modal.hide();

        // Mostrar resultados
        mostrarProveedores(proveedores);

        if (proveedores.length === 0) {
            alert("No se encontraron proveedores con ese criterio");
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
        cargarProveedores();
    }
});