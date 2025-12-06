using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;
using System.Text.Json.Serialization;

namespace HyperInventory.Models
{
    [Table("inventario")]
    public class Inventario
    {
        [Key]
        public int id_inventario { get; set; }

        [Required]
        public int cantidad_inventario { get; set; }

        [Required]
        [StringLength(50)]
        public string ubicacion_inventario { get; set; }

        public int? id_producto { get; set; }

        public int? id_sucursal { get; set; }

        // Propiedades de navegación
        [JsonIgnore]
        [ForeignKey("id_producto")]
        public Producto? Producto { get; set; }

        [JsonIgnore]
        [ForeignKey("id_sucursal")]
        public Sucursal? Sucursal { get; set; }
    }
}




//using System.Text.Json.Serialization;

//namespace HyperInventory.Models
//{
//  public class Inventario
//{
//  public int id_inventario { get; set; }
//public int id_producto { get; set; }
//public int cantidad_inventario { get; set; }
//public string ubicacion_inventario { get; set; }
//public int id_sucursal { get; set; }





//}
//}


//  [JsonIgnore]
// public Producto Producto { get; set; }

//  [JsonIgnore]
//  public Sucursal Sucursal { get; set; }