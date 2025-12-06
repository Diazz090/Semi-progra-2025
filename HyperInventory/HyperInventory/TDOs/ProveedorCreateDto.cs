using System.ComponentModel.DataAnnotations;

namespace HyperInventory.TDOs
{
    public class ProveedorCreateDto
    {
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

        [Required]
        public int id_sucursal { get; set; }
    }
}
