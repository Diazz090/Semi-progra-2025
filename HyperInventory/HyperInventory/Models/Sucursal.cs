using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;
using System.Text.Json.Serialization;

namespace HyperInventory.Models
{
    [Table("sucursal")]
    public class Sucursal
    {
        [Key]
        public int id_sucursal { get; set; }

        [Required]
        [StringLength(50)]
        public string nombre { get; set; }

        [Required]
        [StringLength(50)]
        public string direccion { get; set; }

        [Required]
        [StringLength(50)]
        public string telefono { get; set; }

        // Propiedades de navegación
        [JsonIgnore]
        public ICollection<Proveedor> Proveedores { get; set; } = new List<Proveedor>();

        [JsonIgnore]
        public ICollection<Inventario> Inventarios { get; set; } = new List<Inventario>();

        [JsonIgnore]
        public ICollection<Pedido> Pedidos { get; set; } = new List<Pedido>();
    }
}



// Relaciones
//   public ICollection<Proveedor> Proveedores { get; set; }
//  public ICollection<Inventario> Inventario { get; set; }
//  public ICollection<Pedido> Pedidos { get; set; }