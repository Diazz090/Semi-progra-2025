using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using HyperInventory.Models;

namespace HyperInventory.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class SucursalsController : ControllerBase
    {
        private readonly MyDbContext _context;

        public SucursalsController(MyDbContext context)
        {
            _context = context;
        }

        // GET: api/Sucursals
        [HttpGet]
        public async Task<ActionResult<IEnumerable<Sucursal>>> Getsucursal()
        {
            return await _context.sucursal.ToListAsync();
        }

        [HttpGet("buscar")]
        public async Task<ActionResult<IEnumerable<Sucursal>>> BuscarSucursal(
[FromQuery] SucursalBusquedaParametros parametros)
        {
            // Inicia la consulta
            var consulta = _context.sucursal.AsQueryable();

            // Si mandaron un parámetro "buscar", busca por nombre
            if (!string.IsNullOrEmpty(parametros.buscar))
            {
                consulta = consulta.Where(s =>
                    s.nombre.Contains(parametros.buscar));
            }

            // Si no encontró por nombre, buscar por código (si tuvieras código)
            if (!string.IsNullOrEmpty(parametros.buscar) && consulta.Count() <= 0)
            {
                // Reiniciar consulta
                consulta = _context.sucursal.AsQueryable();

                // Si tu tabla no tiene un campo "código", elimina esto
                consulta = consulta.Where(s =>
                    s.id_sucursal.ToString().Contains(parametros.buscar));
            }

            // Devuelve resultados
            return Ok(await consulta.ToListAsync());
        }

        // GET: api/Sucursals/5
        [HttpGet("{id}")]
        public async Task<ActionResult<Sucursal>> GetSucursal(int id)
        {
            var sucursal = await _context.sucursal.FindAsync(id);

            if (sucursal == null)
            {
                return NotFound();
            }

            return sucursal;
        }

        // PUT: api/Sucursals/5
        // To protect from overposting attacks, see https://go.microsoft.com/fwlink/?linkid=2123754
        [HttpPut("{id}")]
        public async Task<IActionResult> PutSucursal(int id, Sucursal sucursal)
        {
            if (id != sucursal.id_sucursal)
            {
                return BadRequest();
            }

            _context.Entry(sucursal).State = EntityState.Modified;

            try
            {
                await _context.SaveChangesAsync();
            }
            catch (DbUpdateConcurrencyException)
            {
                if (!SucursalExists(id))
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

        // POST: api/Sucursals
        // To protect from overposting attacks, see https://go.microsoft.com/fwlink/?linkid=2123754
        [HttpPost]
        public async Task<ActionResult<Sucursal>> PostSucursal(Sucursal sucursal)
        {
            _context.sucursal.Add(sucursal);
            await _context.SaveChangesAsync();

            return CreatedAtAction("GetSucursal", new { id = sucursal.id_sucursal }, sucursal);
        }

        // DELETE: api/Sucursals/5
        [HttpDelete("{id}")]
        public async Task<IActionResult> DeleteSucursal(int id)
        {
            var sucursal = await _context.sucursal.FindAsync(id);
            if (sucursal == null)
            {
                return NotFound();
            }

            _context.sucursal.Remove(sucursal);
            await _context.SaveChangesAsync();

            return NoContent();
        }

        private bool SucursalExists(int id)
        {
            return _context.sucursal.Any(e => e.id_sucursal == id);
        }
    }
}
