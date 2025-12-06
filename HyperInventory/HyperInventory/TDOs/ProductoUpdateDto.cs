using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace HyperInventory.TDOs
{
    public class ProductoUpdateDto
    {
        [Required]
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
    }
}
