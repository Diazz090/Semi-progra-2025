using System.ComponentModel.DataAnnotations;
//using System.ComponentModel.DataAnnotations.Schema;
using System.Text.Json.Serialization; 


namespace HyperInventory.Models
{
    public class Cliente
    {
        [Key]
        public int id_cliente { get; set; } = 0;

        public string nombre_cliente { get; set; }
        public string direccion_cliente { get; set; }
        public string telefono_cliente { get; set; }
        public string email_cliente { get; set; }

        [JsonIgnore]
        public ICollection<Pedido> Pedidos { get; set; } = new List<Pedido>();

    }
}

//  public ICollection<Pedido> Pedidos { get; set; } = new List<Pedido>(); 