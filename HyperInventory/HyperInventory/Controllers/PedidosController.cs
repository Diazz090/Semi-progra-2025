using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using HyperInventory.Models;
using HyperInventory.DTOs;

namespace HyperInventory.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class PedidoController : ControllerBase
    {
        private readonly MyDbContext _context;

        public PedidoController(MyDbContext context)
        {
            _context = context;
        }

        // GET: api/Pedido
        [HttpGet]
        public async Task<ActionResult<IEnumerable<Pedido>>> GetPedidos()
        {
            return await _context.pedido.ToListAsync();
        }

        [HttpGet("buscar")]
        public async Task<ActionResult<IEnumerable<Pedido>>> BuscarPedido(
[FromQuery] PedidoBusquedaParametros parametros)
        {
            // Inicia la consulta
            var consulta = _context.pedido.AsQueryable();

            // Si mandaron un parámetro "buscar", busca por nombre
            if (!string.IsNullOrEmpty(parametros.buscar))
            {
                consulta = consulta.Where(p =>
                    p.fecha.ToString().Contains(parametros.buscar));
            }

            // Si no encontró por nombre, buscar por código (si tuvieras código)
            if (!string.IsNullOrEmpty(parametros.buscar) && consulta.Count() <= 0)
            {
                // Reiniciar consulta
                consulta = _context.pedido.AsQueryable();

                // Si tu tabla no tiene un campo "código", elimina esto
                consulta = consulta.Where(p =>
                    p.id_pedido.ToString().Contains(parametros.buscar));
            }

            // Devuelve resultados
            return Ok(await consulta.ToListAsync());
        }

        // GET: api/Pedido/5
        [HttpGet("{id}")]
        public async Task<ActionResult<Pedido>> GetPedido(int id)
        {
            var pedido = await _context.pedido.FindAsync(id);

            if (pedido == null)
            {
                return NotFound($"No se encontró el pedido con ID {id}");
            }

            return pedido;
        }

        // PUT: api/Pedido/5
        [HttpPut("{id}")]
        public async Task<IActionResult> PutPedido(int id, PedidoDto pedidoDto)
        {
            if (!ModelState.IsValid)
            {
                return BadRequest(ModelState);
            }

            if (id != pedidoDto.id_pedido)
            {
                return BadRequest("El ID de la ruta no coincide con el ID del pedido");
            }

            // Buscar el pedido existente
            var pedido = await _context.pedido.FindAsync(id);
            if (pedido == null)
            {
                return NotFound($"No se encontró el pedido con ID {id}");
            }

            // Verificar que existan el cliente y la sucursal
            var clienteExiste = await _context.clientes.AnyAsync(c => c.id_cliente == pedidoDto.id_clientes);
            if (!clienteExiste)
            {
                return BadRequest($"El cliente con ID {pedidoDto.id_clientes} no existe");
            }

            var sucursalExiste = await _context.sucursal.AnyAsync(s => s.id_sucursal == pedidoDto.id_sucursal);
            if (!sucursalExiste)
            {
                return BadRequest($"La sucursal con ID {pedidoDto.id_sucursal} no existe");
            }

            // Actualizar las propiedades
            pedido.fecha = pedidoDto.fecha ?? DateTime.Now;
            pedido.total = pedidoDto.total;
            pedido.id_clientes = pedidoDto.id_clientes;
            pedido.id_sucursal = pedidoDto.id_sucursal;

            try
            {
                await _context.SaveChangesAsync();
            }
            catch (DbUpdateConcurrencyException)
            {
                if (!PedidoExists(id))
                {
                    return NotFound();
                }
                else
                {
                    throw;
                }
            }

            return NoContent();
        }

        // POST: api/Pedido
        [HttpPost]
        public async Task<ActionResult<Pedido>> PostPedido(PedidoDto pedidoDto)
        {
            if (!ModelState.IsValid)
            {
                return BadRequest(ModelState);
            }

            // Verificar que no exista un pedido con ese ID (porque no es IDENTITY)
            if (await _context.pedido.AnyAsync(p => p.id_pedido == pedidoDto.id_pedido))
            {
                return BadRequest($"Ya existe un pedido con el ID {pedidoDto.id_pedido}");
            }

            // Verificar que existan el cliente y la sucursal
            var clienteExiste = await _context.clientes.AnyAsync(c => c.id_cliente == pedidoDto.id_clientes);
            if (!clienteExiste)
            {
                return BadRequest($"El cliente con ID {pedidoDto.id_clientes} no existe");
            }

            var sucursalExiste = await _context.sucursal.AnyAsync(s => s.id_sucursal == pedidoDto.id_sucursal);
            if (!sucursalExiste)
            {
                return BadRequest($"La sucursal con ID {pedidoDto.id_sucursal} no existe");
            }

            // Crear el nuevo pedido
            var pedido = new Pedido
            {
                id_pedido = pedidoDto.id_pedido,
                fecha = pedidoDto.fecha ?? DateTime.Now,
                total = pedidoDto.total,
                id_clientes = pedidoDto.id_clientes,
                id_sucursal = pedidoDto.id_sucursal
            };

            _context.pedido.Add(pedido);
            await _context.SaveChangesAsync();

            return CreatedAtAction(nameof(GetPedido), new { id = pedido.id_pedido }, pedido);
        }

        // DELETE: api/Pedido/5
        [HttpDelete("{id}")]
        public async Task<IActionResult> DeletePedido(int id)
        {
            var pedido = await _context.pedido.FindAsync(id);
            if (pedido == null)
            {
                return NotFound($"No se encontró el pedido con ID {id}");
            }

            _context.pedido.Remove(pedido);
            await _context.SaveChangesAsync();

            return NoContent();
        }

        private bool PedidoExists(int id)
        {
            return _context.pedido.Any(e => e.id_pedido == id);
        }
    }
}