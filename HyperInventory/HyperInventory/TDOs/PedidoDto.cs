using System.ComponentModel.DataAnnotations;

namespace HyperInventory.DTOs
{
    public class PedidoDto
    {
        [Required(ErrorMessage = "El ID del pedido es obligatorio")]
        public int id_pedido { get; set; }

        public DateTime? fecha { get; set; }

        [Required(ErrorMessage = "El total es obligatorio")]
        [Range(0.01, double.MaxValue, ErrorMessage = "El total debe ser mayor a 0")]
        public decimal total { get; set; }

        [Required(ErrorMessage = "El ID del cliente es obligatorio")]
        public int id_clientes { get; set; }

        [Required(ErrorMessage = "El ID de la sucursal es obligatorio")]
        public int id_sucursal { get; set; }
    }
}
