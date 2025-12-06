// ============================================
// CONFIGURACIÓN DE LA API
// ============================================
const API_URL = "https://localhost:7214/api/Sucursals";

// ============================================
// CARGAR TODAS LAS SUCURSALES AL INICIO
// ============================================
document.addEventListener("DOMContentLoaded", function () {
    cargarSucursales();
});

// ============================================
// FUNCIÓN: CARGAR TODAS LAS SUCURSALES
// ============================================
async function cargarSucursales() {
    try {
        const response = await fetch(API_URL);
        
        if (!response.ok) {
            throw new Error(`Error HTTP: ${response.status}`);
        }

        const sucursales = await response.json();
        mostrarSucursales(sucursales);
    } catch (error) {
        console.error("Error al cargar sucursales:", error);
        alert("Error al cargar las sucursales. Verifica la conexión con la API.");
    }
}

// ============================================
// FUNCIÓN: MOSTRAR SUCURSALES EN LA TABLA
// ============================================
function mostrarSucursales(sucursales) {
    const tbody = document.getElementById("tablaSucursales");
    tbody.innerHTML = "";

    if (sucursales.length === 0) {
        tbody.innerHTML = `
            <tr>
                <td colspan="5" class="text-center">No hay sucursales registradas</td>
            </tr>
        `;
        return;
    }

    sucursales.forEach(sucursal => {
        const fila = `
            <tr>
                <td>${sucursal.id_sucursal}</td>
                <td>${sucursal.nombre}</td>
                <td>${sucursal.direccion}</td>
                <td>${sucursal.telefono}</td>
                <td>
                    <button class="btn btn-sm btn-warning" 
                        onclick="editarSucursal(${sucursal.id_sucursal}, '${sucursal.nombre}', '${sucursal.direccion}', '${sucursal.telefono}')">
                        ✏️ 
                    </button>
                    <button class="btn btn-sm btn-danger" 
                        onclick="eliminarSucursal(${sucursal.id_sucursal})">
                        🗑️ 
                    </button>
                </td>
            </tr>
        `;
        tbody.innerHTML += fila;
    });
}

// ============================================
// CREAR NUEVA SUCURSAL
// ============================================
document.getElementById("formNuevoSucursal").addEventListener("submit", async function (e) {
    e.preventDefault();

    const nuevaSucursal = {
        nombre: e.target.nombre.value.trim(),
        direccion: e.target.direccion.value.trim(),
        telefono: e.target.telefono.value.trim()
    };

    try {
        const response = await fetch(API_URL, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(nuevaSucursal)
        });

        if (!response.ok) {
            const errorData = await response.json();
            throw new Error(JSON.stringify(errorData));
        }

        alert("✅ Sucursal creada exitosamente");
        
        // Cerrar modal
        const modal = bootstrap.Modal.getInstance(document.getElementById("modalNuevo"));
        modal.hide();
        
        // Limpiar formulario
        e.target.reset();
        
        // Recargar tabla
        cargarSucursales();
    } catch (error) {
        console.error("Error al crear sucursal:", error);
        alert("❌ Error al crear la sucursal. Verifica los datos.");
    }
});

// ============================================
// BUSCAR SUCURSAL
// ============================================
document.getElementById("btnBuscarSucursal").addEventListener("click", async function () {
    const buscar = document.getElementById("inputBuscar").value.trim();

    if (!buscar) {
        alert("⚠️ Por favor ingresa un término de búsqueda");
        return;
    }

    try {
        const response = await fetch(`${API_URL}/buscar?buscar=${encodeURIComponent(buscar)}`);
        
        if (!response.ok) {
            throw new Error(`Error HTTP: ${response.status}`);
        }

        const sucursales = await response.json();
        mostrarSucursales(sucursales);

        // Cerrar modal
        const modal = bootstrap.Modal.getInstance(document.getElementById("modalBuscar"));
        modal.hide();

        if (sucursales.length === 0) {
            alert("ℹ️ No se encontraron sucursales con ese criterio");
        }
    } catch (error) {
        console.error("Error al buscar sucursal:", error);
        alert("❌ Error al buscar. Intenta nuevamente.");
    }
});

// Limpiar búsqueda al cerrar modal
document.getElementById("modalBuscar").addEventListener("hidden.bs.modal", function () {
    document.getElementById("inputBuscar").value = "";
});

// ============================================
// ACTUALIZAR SUCURSAL
// ============================================
document.getElementById("btnActualizarSucursal").addEventListener("click", async function () {
    const id = document.getElementById("editId").value;
    const nombre = document.getElementById("editNombre").value.trim();
    const direccion = document.getElementById("editDireccion").value.trim();
    const telefono = document.getElementById("editTelefono").value.trim();

    if (!nombre || !direccion || !telefono) {
        alert("⚠️ Todos los campos son obligatorios");
        return;
    }

    const sucursalActualizada = {
        id_sucursal: parseInt(id),
        nombre: nombre,
        direccion: direccion,
        telefono: telefono
    };

    try {
        const response = await fetch(`${API_URL}/${id}`, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(sucursalActualizada)
        });

        if (!response.ok) {
            const errorData = await response.text();
            throw new Error(errorData || `Error HTTP: ${response.status}`);
        }

        alert("✅ Sucursal actualizada exitosamente");
        
        // Cerrar modal
        const modal = bootstrap.Modal.getInstance(document.getElementById("modalEditar"));
        modal.hide();
        
        // Recargar tabla
        cargarSucursales();
    } catch (error) {
        console.error("Error al actualizar sucursal:", error);
        alert("❌ Error al actualizar la sucursal. Verifica los datos.");
    }
});

// ============================================
// ELIMINAR SUCURSAL
// ============================================
async function eliminarSucursal(id) {
    if (!confirm("⚠️ ¿Estás seguro de eliminar esta sucursal?")) {
        return;
    }

    try {
        const response = await fetch(`${API_URL}/${id}`, {
            method: "DELETE"
        });

        if (!response.ok) {
            throw new Error(`Error HTTP: ${response.status}`);
        }

        alert("✅ Sucursal eliminada exitosamente");
        cargarSucursales();
    } catch (error) {
        console.error("Error al eliminar sucursal:", error);
        alert("❌ Error al eliminar la sucursal. Puede tener registros relacionados.");
    }
}

// ============================================
// RESETEAR TABLA (Mostrar todas las sucursales)
// ============================================
function resetearTabla() {
    cargarSucursales();
}

// Agregar botón para resetear búsqueda
document.addEventListener("DOMContentLoaded", function () {
    const divBotones = document.querySelector(".d-flex.gap-2");
    const btnResetear = document.createElement("button");
    btnResetear.className = "btn btn-outline-secondary";
    btnResetear.textContent = "🔄 Mostrar todas";
    btnResetear.onclick = resetearTabla;
    divBotones.insertBefore(btnResetear, divBotones.firstChild);
});