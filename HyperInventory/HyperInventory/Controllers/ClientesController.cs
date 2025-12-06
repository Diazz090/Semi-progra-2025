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
    public class ClientesController : ControllerBase
    {
        private readonly MyDbContext _context;

        public ClientesController(MyDbContext context)
        {
            _context = context;
        }

        // GET: api/Clientes
        [HttpGet]
        public async Task<ActionResult<IEnumerable<Cliente>>> Getclientes()
        {
            return await _context.clientes.ToListAsync();
        }



        [HttpGet("buscar")]
        public async Task<ActionResult<IEnumerable<Cliente>>> BuscarCliente(
    [FromQuery] ClientesBusquedaParametros parametros)
        {
            // Inicia la consulta
            var consulta = _context.clientes.AsQueryable();

            // Si mandaron un parámetro "buscar", busca por nombre
            if (!string.IsNullOrEmpty(parametros.buscar))
            {
                consulta = consulta.Where(c =>
                    c.nombre_cliente.Contains(parametros.buscar));
            }

            // Si no encontró por nombre, buscar por código (si tuvieras código)
            if (!string.IsNullOrEmpty(parametros.buscar) && consulta.Count() <= 0)
            {
                // Reiniciar consulta
                consulta = _context.clientes.AsQueryable();

                // Si tu tabla no tiene un campo "código", elimina esto
                consulta = consulta.Where(c =>
                    c.id_cliente.ToString().Contains(parametros.buscar));
            }

            // Devuelve resultados
            return Ok(await consulta.ToListAsync());
        }


        // GET: api/Clientes/5
        [HttpGet("{id}")]
        public async Task<ActionResult<Cliente>> GetCliente(int id)
        {
            var cliente = await _context.clientes.FindAsync(id);

            if (cliente == null)
            {
                return NotFound();
            }

            return cliente;
        }

        // PUT: api/Clientes/5
        // To protect from overposting attacks, see https://go.microsoft.com/fwlink/?linkid=2123754
        [HttpPut("{id}")]
        public async Task<IActionResult> PutCliente(int id, Cliente cliente)
        {
            if (id != cliente.id_cliente)
            {
                return BadRequest();
            }

            _context.Entry(cliente).State = EntityState.Modified;

            try
            {
                await _context.SaveChangesAsync();
            }
            catch (DbUpdateConcurrencyException)
            {
                if (!ClienteExists(id))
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

        // POST: api/Clientes
        // To protect from overposting attacks, see https://go.microsoft.com/fwlink/?linkid=2123754
        [HttpPost]
        public async Task<ActionResult<Cliente>> PostCliente(Cliente cliente)
        {
            _context.clientes.Add(cliente);
            await _context.SaveChangesAsync();

            return CreatedAtAction("GetCliente", new { id = cliente.id_cliente }, cliente);
        }


        // DELETE: api/Clientes/5
        [HttpDelete("{id}")]
        public async Task<IActionResult> DeleteCliente(int id)
        {
            var cliente = await _context.clientes.FindAsync(id);
            if (cliente == null)
            {
                return NotFound();
            }

            _context.clientes.Remove(cliente);
            await _context.SaveChangesAsync();

            return NoContent();
        }

        private bool ClienteExists(int id)
        {
            return _context.clientes.Any(e => e.id_cliente == id);
        }
    }
}
