using Microsoft.EntityFrameworkCore;
namespace HyperInventory.Models
{
    public class MyDbContext : DbContext
    {
        public MyDbContext() { }
        public MyDbContext(DbContextOptions<MyDbContext> options)
            : base(options)
        { }

        // DbSets (tablas)
        public DbSet<Cliente> clientes { get; set; }
        public DbSet<Inventario> inventario { get; set; }
        public DbSet<Pedido> pedido { get; set; }
        public DbSet<Pedido_Detalle> pedido_detalle { get; set; }
        public DbSet<Producto> producto { get; set; }
        public DbSet<Proveedor> proveedor { get; set; }
        public DbSet<Sucursal> sucursal { get; set; }
        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            base.OnModelCreating(modelBuilder);
            modelBuilder.Entity<Cliente>().HasKey(c => c.id_cliente);
            modelBuilder.Entity<Inventario>().HasKey(i => i.id_inventario);
            modelBuilder.Entity<Pedido>().HasKey(p => p.id_pedido);
            modelBuilder.Entity<Pedido_Detalle>().HasKey(pd => pd.id_pedido_detalle);
            modelBuilder.Entity<Producto>().HasKey(pr => pr.id_producto);
            modelBuilder.Entity<Proveedor>().HasKey(pv => pv.id_proveedor);
            modelBuilder.Entity<Sucursal>().HasKey(s => s.id_sucursal);


            // Cliente → Pedidos (1:N)
            modelBuilder.Entity<Pedido>()
                .HasOne(p => p.Cliente)
                .WithMany(c => c.Pedidos) // Cambiado a plural
                .HasForeignKey(p => p.id_clientes)
                .OnDelete(DeleteBehavior.Restrict);


            // Sucursal → Pedidos (1:N)
            modelBuilder.Entity<Pedido>()
                .HasOne(p => p.Sucursal)
                .WithMany(s => s.Pedidos)
                .HasForeignKey(p => p.id_sucursal)
                .OnDelete(DeleteBehavior.Restrict);

            // Sucursal → Proveedores (1:N)
            modelBuilder.Entity<Proveedor>()
                .HasOne(pv => pv.sucursal)
                .WithMany(s => s.Proveedores)
                .HasForeignKey(pv => pv.id_sucursal)
                .OnDelete(DeleteBehavior.Restrict);

            // Proveedor → Productos (1:N)
            modelBuilder.Entity<Producto>()
                .HasOne(pr => pr.Proveedor)
                .WithMany(pv => pv.Productos)
                .HasForeignKey(pr => pr.id_proveedor)
                .OnDelete(DeleteBehavior.Restrict);

            // Producto → Inventarios (1:N)
            modelBuilder.Entity<Inventario>()
                .HasOne(i => i.Producto)
                .WithMany(pr => pr.Inventarios)
                .HasForeignKey(i => i.id_producto)
                .OnDelete(DeleteBehavior.Restrict);

            // Sucursal → Inventarios (1:N)
            modelBuilder.Entity<Inventario>()
                .HasOne(i => i.Sucursal)
                .WithMany(s => s.Inventarios)
                .HasForeignKey(i => i.id_sucursal)
                .OnDelete(DeleteBehavior.Restrict);

            // Pedido → Pedido_Detalle (1:N)
            modelBuilder.Entity<Pedido_Detalle>()
                .HasOne(pd => pd.Pedido)
                .WithMany(p => p.Detalles)
                .HasForeignKey(pd => pd.id_pedido)
                .OnDelete(DeleteBehavior.Cascade);

            // Producto → Pedido_Detalle (1:N)
            modelBuilder.Entity<Pedido_Detalle>()
                .HasOne(pd => pd.Producto)
                .WithMany(pr => pr.PedidoDetalles)
                .HasForeignKey(pd => pd.id_producto)
                .OnDelete(DeleteBehavior.Restrict);

            // ==================== ÍNDICES PARA RENDIMIENTO ====================

            modelBuilder.Entity<Inventario>()
                .HasIndex(i => i.id_producto)
                .HasDatabaseName("IX_inventario_producto");

            modelBuilder.Entity<Inventario>()
                .HasIndex(i => i.id_sucursal)
                .HasDatabaseName("IX_inventario_sucursal");

            modelBuilder.Entity<Pedido>()
                .HasIndex(p => p.id_clientes)
                .HasDatabaseName("IX_pedido_cliente");

            modelBuilder.Entity<Pedido>()
                .HasIndex(p => p.id_sucursal)
                .HasDatabaseName("IX_pedido_sucursal");

            modelBuilder.Entity<Pedido_Detalle>()
                .HasIndex(pd => pd.id_pedido)
                .HasDatabaseName("IX_pedido_detalle_pedido");

            modelBuilder.Entity<Pedido_Detalle>()
                .HasIndex(pd => pd.id_producto)
                .HasDatabaseName("IX_pedido_detalle_producto");

            modelBuilder.Entity<Producto>()
                .HasIndex(pr => pr.id_proveedor)
                .HasDatabaseName("IX_producto_proveedor");

            modelBuilder.Entity<Proveedor>()
                .HasIndex(pv => pv.id_sucursal)
                .HasDatabaseName("IX_proveedor_sucursal");
        
        
        }
        }
}