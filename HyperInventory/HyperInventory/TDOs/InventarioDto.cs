using System.ComponentModel.DataAnnotations;

namespace HyperInventory.TDOs
{
    public class InventarioCreateDto
    {
        [Required]
        public int cantidad_inventario { get; set; }

        [Required]
        [StringLength(50)]
        public string ubicacion_inventario { get; set; }

        [Required]
        public int id_producto { get; set; }

        [Required]
        public int id_sucursal { get; set; }
    }

    public class InventarioUpdateDto
    {
        [Required]
        public int id_inventario { get; set; }

        [Required]
        public int cantidad_inventario { get; set; }

        [Required]
        [StringLength(50)]
        public string ubicacion_inventario { get; set; }

        [Required]
        public int id_producto { get; set; }

        [Required]
        public int id_sucursal { get; set; }
    }
}
