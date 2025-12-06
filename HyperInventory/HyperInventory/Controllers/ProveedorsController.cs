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
    public class ProveedorsController : ControllerBase
    {
        private readonly MyDbContext _context;

        public ProveedorsController(MyDbContext context)
        {
            _context = context;
        }

        // GET: api/Proveedors
        [HttpGet]
        public async Task<ActionResult<IEnumerable<Proveedor>>> Getproveedor()
        {
            return await _context.proveedor.ToListAsync();
        }

        [HttpGet("buscar")]
        public async Task<ActionResult<IEnumerable<Proveedor>>> BuscarProveedor(
[FromQuery] ProveedorBusquedaParametros parametros)
        {
            // Inicia la consulta
            var consulta = _context.proveedor.AsQueryable();

            // Si mandaron un parámetro "buscar", busca por nombre
            if (!string.IsNullOrEmpty(parametros.buscar))
            {
                consulta = consulta.Where(pv =>
                    pv.nombre_proveedor.Contains(parametros.buscar));
            }

            // Si no encontró por nombre, buscar por código (si tuvieras código)
            if (!string.IsNullOrEmpty(parametros.buscar) && consulta.Count() <= 0)
            {
                // Reiniciar consulta
                consulta = _context.proveedor.AsQueryable();

                // Si tu tabla no tiene un campo "código", elimina esto
                consulta = consulta.Where(pv =>
                    pv.id_proveedor.ToString().Contains(parametros.buscar));
            }

            // Devuelve resultados
            return Ok(await consulta.ToListAsync());
        }
        // GET: api/Proveedors/5
        [HttpGet("{id}")]
        public async Task<ActionResult<Proveedor>> GetProveedor(int id)
        {
            var proveedor = await _context.proveedor.FindAsync(id);

            if (proveedor == null)
            {
                return NotFound();
            }

            return proveedor;
        }

        // PUT: api/Proveedors/5
        // To protect from overposting attacks, see https://go.microsoft.com/fwlink/?linkid=2123754
        [HttpPut("{id}")]
        public async Task<IActionResult> PutProveedor(int id, Proveedor proveedor)
        {
            if (id != proveedor.id_proveedor)
            {
                return BadRequest();
            }

            _context.Entry(proveedor).State = EntityState.Modified;

            try
            {
                await _context.SaveChangesAsync();
            }
            catch (DbUpdateConcurrencyException)
            {
                if (!ProveedorExists(id))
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

        // POST: api/Proveedors
        // To protect from overposting attacks, see https://go.microsoft.com/fwlink/?linkid=2123754
        [HttpPost]
        public async Task<ActionResult<Proveedor>> PostProveedor(ProveedorCreateDto proveedorDto)
        {
            // Verificar que la sucursal existe
            var sucursalExiste = await _context.sucursal.AnyAsync(s => s.id_sucursal == proveedorDto.id_sucursal);
            if (!sucursalExiste)
            {
                return BadRequest("La sucursal especificada no existe.");
            }

            var proveedor = new Proveedor
            {
                nombre_proveedor = proveedorDto.nombre_proveedor,
                contacto_proveedor = proveedorDto.contacto_proveedor,
                telefono_proveedor = proveedorDto.telefono_proveedor,
                email_proveedor = proveedorDto.email_proveedor,
                id_sucursal = proveedorDto.id_sucursal
            };

            _context.proveedor.Add(proveedor);
            await _context.SaveChangesAsync();

            return CreatedAtAction("GetProveedor", new { id = proveedor.id_proveedor }, proveedor);
        }

        // DELETE: api/Proveedors/5
        [HttpDelete("{id}")]
        public async Task<IActionResult> DeleteProveedor(int id)
        {
            var proveedor = await _context.proveedor.FindAsync(id);
            if (proveedor == null)
            {
                return NotFound();
            }

            _context.proveedor.Remove(proveedor);
            await _context.SaveChangesAsync();

            return NoContent();
        }

        private bool ProveedorExists(int id)
        {
            return _context.proveedor.Any(e => e.id_proveedor == id);
        }
    }
}
