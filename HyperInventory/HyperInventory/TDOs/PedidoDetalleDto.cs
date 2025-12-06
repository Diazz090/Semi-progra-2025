using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace HyperInventory.TDOs
{
    public class PedidoDetalleCreateDto
    {
        [Required]
        public int cantidad_pedido_detalle { get; set; }

        [Required]
        [Column(TypeName = "decimal(18,2)")]
        public decimal precio_pedido_detalle { get; set; }

        [Required]
        public int id_pedido { get; set; }

        [Required]
        public int id_producto { get; set; }
    }

    public class PedidoDetalleUpdateDto
    {
        [Required]
        public int id_pedido_detalle { get; set; }

        [Required]
        public int cantidad_pedido_detalle { get; set; }

        [Required]
        [Column(TypeName = "decimal(18,2)")]
        public decimal precio_pedido_detalle { get; set; }

        [Required]
        public int id_pedido { get; set; }

        [Required]
        public int id_producto { get; set; }
    }
}