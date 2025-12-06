using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;
using System.Text.Json.Serialization;

namespace HyperInventory.Models
{
    [Table("pedido")]
    public class Pedido
    {
        [Key]
        [DatabaseGenerated(DatabaseGeneratedOption.None)] // No es IDENTITY según tu SQL
        public int id_pedido { get; set; }

        public DateTime? fecha { get; set; }

        [Required]
        [Column(TypeName = "decimal(18,2)")]
        public decimal total { get; set; }

        public int? id_clientes { get; set; }

        public int? id_sucursal { get; set; }

        // Propiedades de navegación
        [JsonIgnore]
        [ForeignKey("id_clientes")]
        public Cliente Cliente { get; set; }

        [JsonIgnore]
        [ForeignKey("id_sucursal")]
        public Sucursal Sucursal { get; set; }

        [JsonIgnore]
        public ICollection<Pedido_Detalle> Detalles { get; set; } = new List<Pedido_Detalle>();
    }
}


//namespace HyperInventory.Models
//{
//  public class Pedido
//{
//    public int id_pedido { get; set; }
//  public int id_clientes { get; set; }
//public DateTime fecha { get; set; }
//public decimal total { get; set; }
//public int id_sucursal { get; set; }


//}
//}


// Relaciones
//   public Cliente Cliente { get; set; }
//  public Sucursal Sucursal { get; set; }
//  public ICollection<Pedido_Detalle> Detalles { get; set; }