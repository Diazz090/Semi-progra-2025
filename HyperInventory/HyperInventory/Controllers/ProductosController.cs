using HyperInventory.Models;
using HyperInventory.TDOs;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;


namespace HyperInventory.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class ProductosController : ControllerBase
    {
        private readonly MyDbContext _context;

        public ProductosController(MyDbContext context)
        {
            _context = context;
        }

        // GET: api/Productos
        [HttpGet]
        public async Task<ActionResult<IEnumerable<Producto>>> Getproducto()
        {
            return await _context.producto.ToListAsync();
        }

        // GET: api/Productos/5
        [HttpGet("{id}")]
        public async Task<ActionResult<Producto>> GetProducto(int id)
        {
            var producto = await _context.producto.FindAsync(id);

            if (producto == null)
            {
                return NotFound();
            }

            return producto;
        }

        [HttpGet("buscar")]
        public async Task<ActionResult<IEnumerable<Producto>>> BuscarProducto(
[FromQuery] ProductoBusquedaParametros parametros)
        {
            // Inicia la consulta
            var consulta = _context.producto.AsQueryable();

            // Si mandaron un parámetro "buscar", busca por nombre
            if (!string.IsNullOrEmpty(parametros.buscar))
            {
                consulta = consulta.Where(pr =>
                    pr.nombre_producto.Contains(parametros.buscar));
            }

            // Si no encontró por nombre, buscar por código (si tuvieras código)
            if (!string.IsNullOrEmpty(parametros.buscar) && consulta.Count() <= 0)
            {
                // Reiniciar consulta
                consulta = _context.producto.AsQueryable();

                // Si tu tabla no tiene un campo "código", elimina esto
                consulta = consulta.Where(pr =>
                    pr.id_producto.ToString().Contains(parametros.buscar));
            }

            // Devuelve resultados
            return Ok(await consulta.ToListAsync());
        }

        // PUT: api/Productos/5
        // To protect from overposting attacks, see https://go.microsoft.com/fwlink/?linkid=2123754
        [HttpPut("{id}")]
        public async Task<IActionResult> PutProducto(int id, ProductoUpdateDto productoDto)
        {
            if (id != productoDto.id_producto)
            {
                return BadRequest("El ID de la URL no coincide con el ID del producto.");
            }

            // Buscar el producto existente
            var producto = await _context.producto.FindAsync(id);
            if (producto == null)
            {
                return NotFound();
            }

            // Validar que el proveedor existe si se proporciona
            if (productoDto.id_proveedor.HasValue)
            {
                var proveedorExiste = await _context.proveedor
                    .AnyAsync(p => p.id_proveedor == productoDto.id_proveedor.Value);

                if (!proveedorExiste)
                {
                    return BadRequest("El proveedor especificado no existe.");
                }
            }

            // Actualizar los campos
            producto.nombre_producto = productoDto.nombre_producto;
            producto.descripcion_producto = productoDto.descripcion_producto;
            producto.precio_producto = productoDto.precio_producto;
            producto.id_proveedor = productoDto.id_proveedor;

            try
            {
                await _context.SaveChangesAsync();
            }
            catch (DbUpdateConcurrencyException)
            {
                if (!ProductoExists(id))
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

        // POST: api/Productos
        // To protect from overposting attacks, see https://go.microsoft.com/fwlink/?linkid=2123754
        [HttpPost]
        public async Task<ActionResult<Producto>> PostProducto(ProductoCreateDto productoDto)
        {
            // Validar que el proveedor existe si se proporciona
            if (productoDto.id_proveedor.HasValue)
            {
                var proveedorExiste = await _context.proveedor
                    .AnyAsync(p => p.id_proveedor == productoDto.id_proveedor.Value);

                if (!proveedorExiste)
                {
                    return BadRequest("El proveedor especificado no existe.");
                }
            }

            var producto = new Producto
            {
                nombre_producto = productoDto.nombre_producto,
                descripcion_producto = productoDto.descripcion_producto,
                precio_producto = productoDto.precio_producto,
                id_proveedor = productoDto.id_proveedor
            };

            _context.producto.Add(producto);
            await _context.SaveChangesAsync();

            return CreatedAtAction("GetProducto", new { id = producto.id_producto }, producto);
        }

        // DELETE: api/Productos/5
        [HttpDelete("{id}")]
        public async Task<IActionResult> DeleteProducto(int id)
        {
            var producto = await _context.producto.FindAsync(id);
            if (producto == null)
            {
                return NotFound();
            }

            _context.producto.Remove(producto);
            await _context.SaveChangesAsync();

            return NoContent();
        }

        private bool ProductoExists(int id)
        {
            return _context.producto.Any(e => e.id_producto == id);
        }
    }
}
