// URL base de la API
const API_URL = "https://localhost:7214/api/Productos";

// ==================================================
// CARGAR TODOS LOS PRODUCTOS AL INICIAR
// ==================================================
document.addEventListener("DOMContentLoaded", function () {
    cargarProductos();
});

// ==================================================
// FUNCIÓN: CARGAR PRODUCTOS
// ==================================================
async function cargarProductos() {
    try {
        const response = await fetch(API_URL);

        if (!response.ok) {
            throw new Error("Error al cargar productos");
        }

        const productos = await response.json();
        mostrarProductos(productos);

    } catch (error) {
        console.error("Error:", error);
        alert("No se pudieron cargar los productos");
    }
}

// ==================================================
// FUNCIÓN: MOSTRAR PRODUCTOS EN LA TABLA
// ==================================================
function mostrarProductos(productos) {
    const tbody = document.getElementById("tablaProductos");
    tbody.innerHTML = "";

    if (productos.length === 0) {
        tbody.innerHTML = `
            <tr>
                <td colspan="6" class="text-center">No hay productos registrados</td>
            </tr>
        `;
        return;
    }

    productos.forEach(prod => {
        const tr = document.createElement("tr");
        tr.innerHTML = `
            <td>${prod.id_producto}</td>
            <td>${prod.nombre_producto}</td>
            <td>${prod.descripcion_producto}</td>
            <td>$${prod.precio_producto.toFixed(2)}</td>
            <td>${prod.id_proveedor || "N/A"}</td>
            <td>
                <button class="btn btn-sm btn-warning" onclick='editarProducto(
                    ${prod.id_producto},
                    "${prod.nombre_producto}",
                    "${prod.descripcion_producto}",
                    ${prod.precio_producto},
                    ${prod.id_proveedor}
                )'>✏️</button>
                
                <button class="btn btn-sm btn-danger" onclick="eliminarProducto(${prod.id_producto})">🗑️</button>
            </td>
        `;
        tbody.appendChild(tr);
    });
}

// ==================================================
// CREAR NUEVO PRODUCTO
// ==================================================
document.getElementById("formNuevo").addEventListener("submit", async function (e) {
    e.preventDefault();

    const formData = new FormData(e.target);
    const nuevoProducto = {
        nombre_producto: formData.get("nombre_producto"),
        descripcion_producto: formData.get("descripcion_producto"),
        precio_producto: parseFloat(formData.get("precio_producto")),
        id_proveedor: parseInt(formData.get("id_proveedor"))
    };

    try {
        const response = await fetch(API_URL, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(nuevoProducto)
        });

        if (!response.ok) {
            const error = await response.json();
            throw new Error(error.title || "Error al crear producto");
        }

        // Cerrar modal
        const modal = bootstrap.Modal.getInstance(document.getElementById("modalNuevo"));
        modal.hide();

        // Limpiar formulario
        e.target.reset();

        // Recargar tabla
        cargarProductos();

        alert("✅ Producto creado exitosamente");

    } catch (error) {
        console.error("Error:", error);
        alert("❌ Error: " + error.message);
    }
});

// ==================================================
// ACTUALIZAR PRODUCTO
// ==================================================
document.getElementById("btnActualizar").addEventListener("click", async function () {
    const id = parseInt(document.getElementById("editId").value);
    const productoActualizado = {
        id_producto: id,
        nombre_producto: document.getElementById("editNombre").value,
        descripcion_producto: document.getElementById("editDescripcion").value,
        precio_producto: parseFloat(document.getElementById("editPrecio").value),
        id_proveedor: parseInt(document.getElementById("editProveedor").value)
    };

    try {
        const response = await fetch(`${API_URL}/${id}`, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(productoActualizado)
        });

        if (!response.ok) {
            const error = await response.json();
            throw new Error(error.title || "Error al actualizar producto");
        }

        // Cerrar modal
        const modal = bootstrap.Modal.getInstance(document.getElementById("modalEditar"));
        modal.hide();

        // Recargar tabla
        cargarProductos();

        alert("✅ Producto actualizado exitosamente");

    } catch (error) {
        console.error("Error:", error);
        alert("❌ Error: " + error.message);
    }
});

// ==================================================
// ELIMINAR PRODUCTO
// ==================================================
async function eliminarProducto(id) {
    if (!confirm("¿Estás seguro de eliminar este producto?")) {
        return;
    }

    try {
        const response = await fetch(`${API_URL}/${id}`, {
            method: "DELETE"
        });

        if (!response.ok) {
            throw new Error("Error al eliminar producto");
        }

        cargarProductos();
        alert("✅ Producto eliminado exitosamente");

    } catch (error) {
        console.error("Error:", error);
        alert("❌ Error al eliminar: " + error.message);
    }
}

// ==================================================
// BUSCAR PRODUCTO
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
            throw new Error("Error al buscar productos");
        }

        const productos = await response.json();

        // Cerrar modal de búsqueda
        const modal = bootstrap.Modal.getInstance(document.getElementById("modalBuscar"));
        modal.hide();

        // Mostrar resultados
        mostrarProductos(productos);

        if (productos.length === 0) {
            alert("No se encontraron productos con ese criterio");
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
        cargarProductos();
    }
});