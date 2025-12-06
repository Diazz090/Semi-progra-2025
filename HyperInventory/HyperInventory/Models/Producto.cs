using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;
using System.Text.Json.Serialization;

namespace HyperInventory.Models
{
    [Table("producto")]
    public class Producto
    {
        [Key]
        public int id_producto { get; set; }

        [Required]
        [StringLength(50)]
        public string nombre_producto { get; set; }

        [Required]
        [StringLength(50)]
        public string descripcion_producto { get; set; }

        [Required]
        [Column(TypeName = "decimal(18,2)")]
        public decimal precio_producto { get; set; }

        public int? id_proveedor { get; set; }

        // Propiedades de navegación
        [JsonIgnore]
        [ForeignKey("id_proveedor")]
        public Proveedor? Proveedor { get; set; }

        [JsonIgnore]
        public ICollection<Inventario> Inventarios { get; set; } = new List<Inventario>();

        [JsonIgnore]
        public ICollection<Pedido_Detalle> PedidoDetalles { get; set; } = new List<Pedido_Detalle>();
    }
}



// Relaciones
//  public Proveedor Proveedor { get; set; }
//  public ICollection<Inventario> Inventario { get; set; }
//   public ICollection<Pedido_Detalle> PedidoDetalles { get; set; }