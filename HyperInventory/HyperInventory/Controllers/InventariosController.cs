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
    public class InventariosController : ControllerBase
    {
        private readonly MyDbContext _context;

        public InventariosController(MyDbContext context)
        {
            _context = context;
        }

        // GET: api/Inventarios
        [HttpGet]
        public async Task<ActionResult<IEnumerable<Inventario>>> Getinventario()
        {
            return await _context.inventario.ToListAsync();
        }

        [HttpGet("buscar")]
        public async Task<ActionResult<IEnumerable<Inventario>>> BuscarInventario(
            [FromQuery] InventarioBusquedaParametros parametros)
        {
            var consulta = _context.inventario.AsQueryable();

            if (!string.IsNullOrEmpty(parametros.buscar))
            {
                consulta = consulta.Where(i =>
                    i.cantidad_inventario.ToString().Contains(parametros.buscar));
            }

            if (!string.IsNullOrEmpty(parametros.buscar) && consulta.Count() <= 0)
            {
                consulta = _context.inventario.AsQueryable();
                consulta = consulta.Where(i =>
                    i.id_inventario.ToString().Contains(parametros.buscar));
            }

            return Ok(await consulta.ToListAsync());
        }

        // GET: api/Inventarios/5
        [HttpGet("{id}")]
        public async Task<ActionResult<Inventario>> GetInventario(int id)
        {
            var inventario = await _context.inventario.FindAsync(id);

            if (inventario == null)
            {
                return NotFound();
            }

            return inventario;
        }

        // PUT: api/Inventarios/5
        [HttpPut("{id}")]
        public async Task<IActionResult> PutInventario(int id, InventarioUpdateDto inventarioDto)
        {
            if (id != inventarioDto.id_inventario)
            {
                return BadRequest("El ID de la URL no coincide con el ID del inventario.");
            }

            // Buscar el inventario existente
            var inventario = await _context.inventario.FindAsync(id);
            if (inventario == null)
            {
                return NotFound();
            }

            // Validar que el producto existe
            var productoExiste = await _context.producto.AnyAsync(p => p.id_producto == inventarioDto.id_producto);
            if (!productoExiste)
            {
                return BadRequest("El producto especificado no existe.");
            }

            // Validar que la sucursal existe
            var sucursalExiste = await _context.sucursal.AnyAsync(s => s.id_sucursal == inventarioDto.id_sucursal);
            if (!sucursalExiste)
            {
                return BadRequest("La sucursal especificada no existe.");
            }

            // Actualizar los campos
            inventario.cantidad_inventario = inventarioDto.cantidad_inventario;
            inventario.ubicacion_inventario = inventarioDto.ubicacion_inventario;
            inventario.id_producto = inventarioDto.id_producto;
            inventario.id_sucursal = inventarioDto.id_sucursal;

            try
            {
                await _context.SaveChangesAsync();
            }
            catch (DbUpdateConcurrencyException)
            {
                if (!InventarioExists(id))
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

        // POST: api/Inventarios
        [HttpPost]
        public async Task<ActionResult<Inventario>> PostInventario(InventarioCreateDto inventarioDto)
        {
            // Validar que el producto existe
            var productoExiste = await _context.producto.AnyAsync(p => p.id_producto == inventarioDto.id_producto);
            if (!productoExiste)
            {
                return BadRequest("El producto especificado no existe.");
            }

            // Validar que la sucursal existe
            var sucursalExiste = await _context.sucursal.AnyAsync(s => s.id_sucursal == inventarioDto.id_sucursal);
            if (!sucursalExiste)
            {
                return BadRequest("La sucursal especificada no existe.");
            }

            var inventario = new Inventario
            {
                cantidad_inventario = inventarioDto.cantidad_inventario,
                ubicacion_inventario = inventarioDto.ubicacion_inventario,
                id_producto = inventarioDto.id_producto,
                id_sucursal = inventarioDto.id_sucursal
            };

            _context.inventario.Add(inventario);
            await _context.SaveChangesAsync();

            return CreatedAtAction("GetInventario", new { id = inventario.id_inventario }, inventario);
        }

        // DELETE: api/Inventarios/5
        [HttpDelete("{id}")]
        public async Task<IActionResult> DeleteInventario(int id)
        {
            var inventario = await _context.inventario.FindAsync(id);
            if (inventario == null)
            {
                return NotFound();
            }

            _context.inventario.Remove(inventario);
            await _context.SaveChangesAsync();

            return NoContent();
        }

        private bool InventarioExists(int id)
        {
            return _context.inventario.Any(e => e.id_inventario == id);
        }
    }
}