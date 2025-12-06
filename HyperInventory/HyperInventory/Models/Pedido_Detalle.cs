using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;
using System.Text.Json.Serialization;

namespace HyperInventory.Models
{
    [Table("pedido_detalle")]
    public class Pedido_Detalle
    {
        [Key]
        public int id_pedido_detalle { get; set; }

        [Required]
        public int cantidad_pedido_detalle { get; set; }

        [Required]
        [Column(TypeName = "decimal(18,2)")]
        public decimal precio_pedido_detalle { get; set; }

        public int? id_pedido { get; set; }

        public int? id_producto { get; set; }

        // Propiedades de navegación
        [JsonIgnore]
        [ForeignKey("id_pedido")]
        public Pedido? Pedido { get; set; }

        [JsonIgnore]
        [ForeignKey("id_producto")]
        public Producto? Producto { get; set; }
    }
}




// Relaciones
//  public Pedido Pedido { get; set; }
//  public Producto Producto { get; set; }