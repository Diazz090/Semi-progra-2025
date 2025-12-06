using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using HyperInventory.Models;
using HyperInventory.TDOs;

namespace HyperInventory.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class Pedido_DetalleController : ControllerBase
    {
        private readonly MyDbContext _context;

        public Pedido_DetalleController(MyDbContext context)
        {
            _context = context;
        }

        // GET: api/Pedido_Detalle
        [HttpGet]
        public async Task<ActionResult<IEnumerable<Pedido_Detalle>>> Getpedido_detalle()
        {
            return await _context.pedido_detalle.ToListAsync();
        }

        [HttpGet("buscar")]
        public async Task<ActionResult<IEnumerable<Pedido_Detalle>>> BuscarPedidoDetalle(
            [FromQuery] Pedido_DetalleBusquedaParametros parametros)
        {
            var consulta = _context.pedido_detalle.AsQueryable();

            if (!string.IsNullOrEmpty(parametros.buscar))
            {
                consulta = consulta.Where(pd =>
                    pd.cantidad_pedido_detalle.ToString().Contains(parametros.buscar));
            }

            if (!string.IsNullOrEmpty(parametros.buscar) && consulta.Count() <= 0)
            {
                consulta = _context.pedido_detalle.AsQueryable();
                consulta = consulta.Where(pd =>
                    pd.id_pedido_detalle.ToString().Contains(parametros.buscar));
            }

            return Ok(await consulta.ToListAsync());
        }

        // GET: api/Pedido_Detalle/5
        [HttpGet("{id}")]
        public async Task<ActionResult<Pedido_Detalle>> GetPedido_Detalle(int id)
        {
            var pedido_Detalle = await _context.pedido_detalle.FindAsync(id);

            if (pedido_Detalle == null)
            {
                return NotFound();
            }

            return pedido_Detalle;
        }

        // PUT: api/Pedido_Detalle/5
        [HttpPut("{id}")]
        public async Task<IActionResult> PutPedido_Detalle(int id, PedidoDetalleUpdateDto pedidoDetalleDto)
        {
            if (id != pedidoDetalleDto.id_pedido_detalle)
            {
                return BadRequest("El ID de la URL no coincide con el ID del pedido detalle.");
            }

            // Buscar el pedido detalle existente
            var pedidoDetalle = await _context.pedido_detalle.FindAsync(id);
            if (pedidoDetalle == null)
            {
                return NotFound();
            }

            // Validar que el pedido existe
            var pedidoExiste = await _context.pedido.AnyAsync(p => p.id_pedido == pedidoDetalleDto.id_pedido);
            if (!pedidoExiste)
            {
                return BadRequest("El pedido especificado no existe.");
            }

            // Validar que el producto existe
            var productoExiste = await _context.producto.AnyAsync(p => p.id_producto == pedidoDetalleDto.id_producto);
            if (!productoExiste)
            {
                return BadRequest("El producto especificado no existe.");
            }

            // Actualizar los campos
            pedidoDetalle.cantidad_pedido_detalle = pedidoDetalleDto.cantidad_pedido_detalle;
            pedidoDetalle.precio_pedido_detalle = pedidoDetalleDto.precio_pedido_detalle;
            pedidoDetalle.id_pedido = pedidoDetalleDto.id_pedido;
            pedidoDetalle.id_producto = pedidoDetalleDto.id_producto;

            try
            {
                await _context.SaveChangesAsync();
            }
            catch (DbUpdateConcurrencyException)
            {
                if (!Pedido_DetalleExists(id))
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

        // POST: api/Pedido_Detalle
        [HttpPost]
        public async Task<ActionResult<Pedido_Detalle>> PostPedido_Detalle(PedidoDetalleCreateDto pedidoDetalleDto)
        {
            // Validar que el pedido existe
            var pedidoExiste = await _context.pedido.AnyAsync(p => p.id_pedido == pedidoDetalleDto.id_pedido);
            if (!pedidoExiste)
            {
                return BadRequest("El pedido especificado no existe.");
            }

            // Validar que el producto existe
            var productoExiste = await _context.producto.AnyAsync(p => p.id_producto == pedidoDetalleDto.id_producto);
            if (!productoExiste)
            {
                return BadRequest("El producto especificado no existe.");
            }

            var pedidoDetalle = new Pedido_Detalle
            {
                cantidad_pedido_detalle = pedidoDetalleDto.cantidad_pedido_detalle,
                precio_pedido_detalle = pedidoDetalleDto.precio_pedido_detalle,
                id_pedido = pedidoDetalleDto.id_pedido,
                id_producto = pedidoDetalleDto.id_producto
            };

            _context.pedido_detalle.Add(pedidoDetalle);
            await _context.SaveChangesAsync();

            return CreatedAtAction("GetPedido_Detalle", new { id = pedidoDetalle.id_pedido_detalle }, pedidoDetalle);
        }

        // DELETE: api/Pedido_Detalle/5
        [HttpDelete("{id}")]
        public async Task<IActionResult> DeletePedido_Detalle(int id)
        {
            var pedido_Detalle = await _context.pedido_detalle.FindAsync(id);
            if (pedido_Detalle == null)
            {
                return NotFound();
            }

            _context.pedido_detalle.Remove(pedido_Detalle);
            await _context.SaveChangesAsync();

            return NoContent();
        }

        private bool Pedido_DetalleExists(int id)
        {
            return _context.pedido_detalle.Any(e => e.id_pedido_detalle == id);
        }
    }
}
