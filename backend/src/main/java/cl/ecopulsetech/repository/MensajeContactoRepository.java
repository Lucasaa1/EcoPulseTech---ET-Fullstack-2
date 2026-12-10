package cl.ecopulsetech.repository;

import cl.ecopulsetech.entity.MensajeContacto;
import org.springframework.data.jpa.repository.JpaRepository;

public interface MensajeContactoRepository extends JpaRepository<MensajeContacto, Long> {
}
