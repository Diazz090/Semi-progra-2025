// ============================================
// CONFIGURACIÓN DE LA API
// ============================================
const API_URL = "https://localhost:7214/api/Pedido";
const API_CLIENTES = "https://localhost:7214/api/Clientes";
const API_SUCURSALES = "https://localhost:7214/api/Sucursals";

// Cache para clientes y sucursales
let clientesCache = [];
let sucursalesCache = [];

// ============================================
// CARGAR DATOS AL INICIO
// ============================================
document.addEventListener("DOMContentLoaded", function () {
    cargarPedidos();
    cargarClientes();
    cargarSucursales();
});

// ============================================
// FUNCIÓN: CARGAR TODOS LOS PEDIDOS
// ============================================
async function cargarPedidos() {
    try {
        const response = await fetch(API_URL);

        if (!response.ok) {
            throw new Error(`Error HTTP: ${response.status}`);
        }

        const pedidos = await response.json();
        mostrarPedidos(pedidos);
    } catch (error) {
        console.error("Error al cargar pedidos:", error);
        alert("Error al cargar los pedidos. Verifica la conexión con la API.");
    }
}

// ============================================
// FUNCIÓN: CARGAR CLIENTES PARA LOS SELECTS
// ============================================
async function cargarClientes() {
    try {
        const response = await fetch(API_CLIENTES);

        if (!response.ok) {
            throw new Error(`Error HTTP: ${response.status}`);
        }

        clientesCache = await response.json();

        // Llenar select de nuevo pedido
        const selectNuevo = document.getElementById("selectClienteNuevo");
        selectNuevo.innerHTML = '<option value="">Seleccione un cliente...</option>';

        // Llenar select de editar pedido
        const selectEditar = document.getElementById("editCliente");
        selectEditar.innerHTML = '<option value="">Seleccione un cliente...</option>';

        clientesCache.forEach(cliente => {
            const optionNuevo = `<option value="${cliente.id_cliente}">${cliente.nombre_cliente}</option>`;
            const optionEditar = `<option value="${cliente.id_cliente}">${cliente.nombre_cliente}</option>`;
            selectNuevo.innerHTML += optionNuevo;
            selectEditar.innerHTML += optionEditar;
        });
    } catch (error) {
        console.error("Error al cargar clientes:", error);
    }
}

// ============================================
// FUNCIÓN: CARGAR SUCURSALES PARA LOS SELECTS
// ============================================
async function cargarSucursales() {
    try {
        const response = await fetch(API_SUCURSALES);

        if (!response.ok) {
            throw new Error(`Error HTTP: ${response.status}`);
        }

        sucursalesCache = await response.json();

        // Llenar select de nuevo pedido
        const selectNuevo = document.getElementById("selectSucursalNuevo");
        selectNuevo.innerHTML = '<option value="">Seleccione una sucursal...</option>';

        // Llenar select de editar pedido
        const selectEditar = document.getElementById("editSucursal");
        selectEditar.innerHTML = '<option value="">Seleccione una sucursal...</option>';

        sucursalesCache.forEach(sucursal => {
            const optionNuevo = `<option value="${sucursal.id_sucursal}">${sucursal.nombre}</option>`;
            const optionEditar = `<option value="${sucursal.id_sucursal}">${sucursal.nombre}</option>`;
            selectNuevo.innerHTML += optionNuevo;
            selectEditar.innerHTML += optionEditar;
        });
    } catch (error) {
        console.error("Error al cargar sucursales:", error);
    }
}

// ============================================
// FUNCIÓN: OBTENER NOMBRE DEL CLIENTE POR ID
// ============================================
function obtenerNombreCliente(idCliente) {
    const cliente = clientesCache.find(c => c.id_cliente === idCliente);
    return cliente ? cliente.nombre_cliente : `Cliente ID: ${idCliente}`;
}

// ============================================
// FUNCIÓN: OBTENER NOMBRE DE LA SUCURSAL POR ID
// ============================================
function obtenerNombreSucursal(idSucursal) {
    const sucursal = sucursalesCache.find(s => s.id_sucursal === idSucursal);
    return sucursal ? sucursal.nombre : `Sucursal ID: ${idSucursal}`;
}

// ============================================
// FUNCIÓN: FORMATEAR FECHA
// ============================================
function formatearFecha(fecha) {
    if (!fecha) return "Sin fecha";

    const date = new Date(fecha);
    const dia = String(date.getDate()).padStart(2, '0');
    const mes = String(date.getMonth() + 1).padStart(2, '0');
    const anio = date.getFullYear();
    const horas = String(date.getHours()).padStart(2, '0');
    const minutos = String(date.getMinutes()).padStart(2, '0');

    return `${dia}/${mes}/${anio} ${horas}:${minutos}`;
}

// ============================================
// FUNCIÓN: FORMATEAR MONEDA
// ============================================
function formatearMoneda(valor) {
    return new Intl.NumberFormat('es-SV', {
        style: 'currency',
        currency: 'USD'
    }).format(valor);
}

// ============================================
// FUNCIÓN: MOSTRAR PEDIDOS EN LA TABLA
// ============================================
function mostrarPedidos(pedidos) {
    const tbody = document.getElementById("tablaPedidos");
    tbody.innerHTML = "";

    if (pedidos.length === 0) {
        tbody.innerHTML = `
            <tr>
                <td colspan="6" class="text-center">No hay pedidos registrados</td>
            </tr>
        `;
        return;
    }

    pedidos.forEach(pedido => {
        const nombreCliente = obtenerNombreCliente(pedido.id_clientes);
        const nombreSucursal = obtenerNombreSucursal(pedido.id_sucursal);

        const fila = `
            <tr>
                <td>${pedido.id_pedido}</td>
                <td>${formatearFecha(pedido.fecha)}</td>
                <td>${formatearMoneda(pedido.total)}</td>
                <td>${nombreCliente}</td>
                <td>${nombreSucursal}</td>
                <td>
                    <button class="btn btn-sm btn-warning" 
                        onclick="editarPedido(${pedido.id_pedido}, '${pedido.fecha || ''}', ${pedido.total}, ${pedido.id_clientes}, ${pedido.id_sucursal})">
                        ✏️ 
                    </button>
                    <button class="btn btn-sm btn-danger" 
                        onclick="eliminarPedido(${pedido.id_pedido})">
                        🗑️ 
                    </button>
                </td>
            </tr>
        `;
        tbody.innerHTML += fila;
    });
}

// ============================================
// CREAR NUEVO PEDIDO
// ============================================
document.getElementById("formNuevo").addEventListener("submit", async function (e) {
    e.preventDefault();

    const formData = new FormData(e.target);

    const nuevoPedido = {
        id_pedido: parseInt(formData.get("id_pedido")),
        fecha: formData.get("fecha") || null,
        total: parseFloat(formData.get("total")),
        id_clientes: parseInt(formData.get("id_clientes")),
        id_sucursal: parseInt(formData.get("id_sucursal"))
    };

    try {
        const response = await fetch(API_URL, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(nuevoPedido)
        });

        if (!response.ok) {
            const errorData = await response.json();
            throw new Error(errorData.title || JSON.stringify(errorData));
        }

        alert("✅ Pedido creado exitosamente");

        // Cerrar modal
        const modal = bootstrap.Modal.getInstance(document.getElementById("modalNuevo"));
        modal.hide();

        // Limpiar formulario
        e.target.reset();

        // Recargar tabla
        cargarPedidos();
    } catch (error) {
        console.error("Error al crear pedido:", error);
        alert(`❌ Error al crear el pedido: ${error.message}`);
    }
});

// ============================================
// BUSCAR PEDIDO
// ============================================
document.getElementById("btnBuscar").addEventListener("click", async function () {
    const buscar = document.getElementById("inputBuscar").value.trim();

    if (!buscar) {
        alert("⚠️ Por favor ingresa un ID de pedido");
        return;
    }

    try {
        const response = await fetch(`${API_URL}/buscar?buscar=${encodeURIComponent(buscar)}`);

        if (!response.ok) {
            throw new Error(`Error HTTP: ${response.status}`);
        }

        const pedidos = await response.json();
        mostrarPedidos(pedidos);

        // Cerrar modal
        const modal = bootstrap.Modal.getInstance(document.getElementById("modalBuscar"));
        modal.hide();

        if (pedidos.length === 0) {
            alert("ℹ️ No se encontraron pedidos con ese criterio");
        }
    } catch (error) {
        console.error("Error al buscar pedido:", error);
        alert("❌ Error al buscar. Intenta nuevamente.");
    }
});

// Limpiar búsqueda al cerrar modal
document.getElementById("modalBuscar").addEventListener("hidden.bs.modal", function () {
    document.getElementById("inputBuscar").value = "";
});

// ============================================
// ACTUALIZAR PEDIDO
// ============================================
document.getElementById("btnActualizar").addEventListener("click", async function () {
    const id = parseInt(document.getElementById("editId").value);
    const fecha = document.getElementById("editFecha").value || null;
    const total = parseFloat(document.getElementById("editTotal").value);
    const idCliente = parseInt(document.getElementById("editCliente").value);
    const idSucursal = parseInt(document.getElementById("editSucursal").value);

    if (!total || !idCliente || !idSucursal) {
        alert("⚠️ Todos los campos son obligatorios");
        return;
    }

    const pedidoActualizado = {
        id_pedido: id,
        fecha: fecha,
        total: total,
        id_clientes: idCliente,
        id_sucursal: idSucursal
    };

    try {
        const response = await fetch(`${API_URL}/${id}`, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(pedidoActualizado)
        });

        if (!response.ok) {
            const errorData = await response.text();
            throw new Error(errorData || `Error HTTP: ${response.status}`);
        }

        alert("✅ Pedido actualizado exitosamente");

        // Cerrar modal
        const modal = bootstrap.Modal.getInstance(document.getElementById("modalEditar"));
        modal.hide();

        // Recargar tabla
        cargarPedidos();
    } catch (error) {
        console.error("Error al actualizar pedido:", error);
        alert(`❌ Error al actualizar el pedido: ${error.message}`);
    }
});

// ============================================
// ELIMINAR PEDIDO
// ============================================
async function eliminarPedido(id) {
    if (!confirm("⚠️ ¿Estás seguro de eliminar este pedido?")) {
        return;
    }

    try {
        const response = await fetch(`${API_URL}/${id}`, {
            method: "DELETE"
        });

        if (!response.ok) {
            throw new Error(`Error HTTP: ${response.status}`);
        }

        alert("✅ Pedido eliminado exitosamente");
        cargarPedidos();
    } catch (error) {
        console.error("Error al eliminar pedido:", error);
        alert("❌ Error al eliminar el pedido. Puede tener detalles relacionados.");
    }
}

// ============================================
// RESETEAR TABLA (Mostrar todos los pedidos)
// ============================================
function resetearTabla() {
    cargarPedidos();
}

// Agregar botón para resetear búsqueda
document.addEventListener("DOMContentLoaded", function () {
    const divBotones = document.querySelector(".d-flex.gap-2");
    const btnResetear = document.createElement("button");
    btnResetear.className = "btn btn-outline-secondary";
    btnResetear.textContent = "🔄 Mostrar todos";
    btnResetear.onclick = resetearTabla;
    divBotones.insertBefore(btnResetear, divBotones.firstChild);
});