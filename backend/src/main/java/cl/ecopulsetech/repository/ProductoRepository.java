package cl.ecopulsetech.repository;

import cl.ecopulsetech.entity.Producto;
import org.springframework.data.jpa.repository.JpaRepository;

public interface ProductoRepository extends JpaRepository<Producto, Long> {
}
