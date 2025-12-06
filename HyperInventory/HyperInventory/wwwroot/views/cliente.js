document.addEventListener("DOMContentLoaded", cargarClientes);

// URL base de tu API
const API_URL = "https://localhost:7214/api/Clientes";

function cargarClientes() {
    fetch(API_URL)
        .then(r => r.json())
        .then(data => {
            const tabla = document.getElementById("tablaClientes");
            tabla.innerHTML = "";

            data.forEach(c => {
                tabla.innerHTML += `
                <tr onclick="editarCliente(${c.id_cliente}, '${c.nombre_cliente}', '${c.direccion_cliente}', '${c.telefono_cliente}', '${c.email_cliente}')">
                    <td>${c.id_cliente}</td>
                    <td>${c.nombre_cliente}</td>
                    <td>${c.direccion_cliente}</td>
                    <td>${c.telefono_cliente}</td>
                    <td>${c.email_cliente}</td>
                    <td>
                        <button class="btn-action btn-edit"
                        onclick="event.stopPropagation(); editarCliente(${c.id_cliente}, '${c.nombre_cliente}','${c.direccion_cliente}','${c.telefono_cliente}','${c.email_cliente}')">
                            ✏️ Editar
                        </button>

                        <button class="btn-action btn-delete"
                        onclick="event.stopPropagation(); eliminarCliente(${c.id_cliente})">
                            🗑️ Eliminar
                        </button>
                    </td>
                </tr>`;
            });
        })
        .catch(error => {
            console.error("Error al cargar clientes:", error);
            alert("Error al cargar los clientes. Verifica la consola.");
        });
}

// Escuchar el envío del formulario
document.getElementById("formNuevo").addEventListener("submit", guardarCliente);

async function guardarCliente(e) {
    e.preventDefault();

    const inputs = document.querySelectorAll("#formNuevo input");

    let cliente = {
        nombre_cliente: inputs[0].value,
        direccion_cliente: inputs[1].value,
        telefono_cliente: inputs[2].value,
        email_cliente: inputs[3].value
    };

    console.log("Enviando cliente:", cliente);

    try {
        const respuesta = await fetch(API_URL, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(cliente)
        });

        console.log("Status de respuesta:", respuesta.status);

        if (!respuesta.ok) {
            const errorText = await respuesta.text();
            console.error("Error del servidor:", errorText);
            throw new Error(`Error HTTP: ${respuesta.status}`);
        }

        const resultado = await respuesta.json();
        console.log("Cliente guardado:", resultado);

        const modal = bootstrap.Modal.getInstance(document.getElementById("modalNuevo"));
        modal.hide();

        document.getElementById("formNuevo").reset();
        cargarClientes();

        alert("Cliente guardado exitosamente");

    } catch (error) {
        console.error("Error al guardar cliente:", error);
        alert("Error al guardar el cliente. Verifica la consola para más detalles.");
    }
}

document.querySelector("#modalEditar .btn-warning").addEventListener("click", actualizarCliente);

async function actualizarCliente() {
    const cliente = {
        id_cliente: parseInt(document.getElementById("editId").value),
        nombre_cliente: document.getElementById("editNombre").value,
        direccion_cliente: document.getElementById("editDireccion").value,
        telefono_cliente: document.getElementById("editTelefono").value,
        email_cliente: document.getElementById("editEmail").value
    };

    console.log("Actualizando cliente:", cliente);

    try {
        const respuesta = await fetch(`${API_URL}/${cliente.id_cliente}`, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(cliente)
        });

        if (!respuesta.ok) {
            const errorText = await respuesta.text();
            console.error("Error del servidor:", errorText);
            throw new Error(`Error HTTP: ${respuesta.status}`);
        }

        console.log("Cliente actualizado exitosamente");

        const modal = bootstrap.Modal.getInstance(document.getElementById("modalEditar"));
        modal.hide();

        cargarClientes();
        alert("Cliente actualizado exitosamente");

    } catch (error) {
        console.error("Error al actualizar cliente:", error);
        alert("Error al actualizar el cliente. Verifica la consola.");
    }
}

async function eliminarCliente(id) {
    if (!confirm("¿Seguro que quieres eliminar el cliente " + id + "?")) return;

    try {
        const respuesta = await fetch(`${API_URL}/${id}`, {
            method: "DELETE"
        });

        if (!respuesta.ok) {
            throw new Error(`Error HTTP: ${respuesta.status}`);
        }

        console.log("Cliente eliminado exitosamente");
        cargarClientes();
        alert("Cliente eliminado exitosamente");

    } catch (error) {
        console.error("Error al eliminar cliente:", error);
        alert("Error al eliminar el cliente. Verifica la consola.");
    }
}

// ⚠️ CORRECCIÓN AQUÍ: cambiar .btn-primary a .btn-success
document.querySelector("#modalBuscar .btn-success").addEventListener("click", buscarCliente);

function buscarCliente() {
    const texto = document.getElementById("inputBuscar").value;

    fetch(`${API_URL}/buscar?buscar=${encodeURIComponent(texto)}`)
        .then(r => {
            if (!r.ok) {
                throw new Error(`Error HTTP: ${r.status}`);
            }
            return r.json();
        })
        .then(data => {
            const tabla = document.getElementById("tablaClientes");
            tabla.innerHTML = "";

            if (data.length === 0) {
                tabla.innerHTML = '<tr><td colspan="6" class="text-center">No se encontraron resultados</td></tr>';
                return;
            }

            data.forEach(c => {
                tabla.innerHTML += `
                <tr onclick="editarCliente(${c.id_cliente}, '${c.nombre_cliente}', '${c.direccion_cliente}', '${c.telefono_cliente}', '${c.email_cliente}')">
                    <td>${c.id_cliente}</td>
                    <td>${c.nombre_cliente}</td>
                    <td>${c.direccion_cliente}</td>
                    <td>${c.telefono_cliente}</td>
                    <td>${c.email_cliente}</td>
                    <td>
                        <button class="btn-action btn-edit"
                        onclick="event.stopPropagation(); editarCliente(${c.id_cliente}, '${c.nombre_cliente}','${c.direccion_cliente}','${c.telefono_cliente}','${c.email_cliente}')">
                            ✏️ Editar
                        </button>

                        <button class="btn-action btn-delete"
                        onclick="event.stopPropagation(); eliminarCliente(${c.id_cliente})">
                            🗑️ Eliminar
                        </button>
                    </td>
                </tr>`;
            });

            const modal = bootstrap.Modal.getInstance(document.getElementById("modalBuscar"));
            modal.hide();
        })
        .catch(error => {
            console.error("Error al buscar clientes:", error);
            alert("Error al buscar. Verifica la consola.");
        });
}