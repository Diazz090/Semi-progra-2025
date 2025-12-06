using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;
using System.Text.Json.Serialization;

namespace HyperInventory.Models
{
    [Table("proveedor")]
    public class Proveedor
    {
        [Key]
        public int id_proveedor { get; set; }

        [Required]
        [StringLength(50)]
        public string nombre_proveedor { get; set; }

        [Required]
        [StringLength(50)]
        public string contacto_proveedor { get; set; }

        [Required]
        [StringLength(50)]
        public string telefono_proveedor { get; set; }

        [Required]
        [StringLength(50)]
        [EmailAddress]
        public string email_proveedor { get; set; }

        [Required]  // ← AGREGAR ESTO si id_sucursal debe ser obligatorio
        public int id_sucursal { get; set; }  // ← Cambiar de int? a int (quitar el nullable)

        // Propiedades de navegación
        [JsonIgnore]
        [ForeignKey("id_sucursal")]
        public Sucursal? sucursal { get; set; }  // ← Agregar el ? para hacerla nullable

        [JsonIgnore]
        public ICollection<Producto> Productos { get; set; } = new List<Producto>();
    }
}



//  public Sucursal Sucursal { get; set; }
//  public ICollection<Producto> Productos { get; set; }