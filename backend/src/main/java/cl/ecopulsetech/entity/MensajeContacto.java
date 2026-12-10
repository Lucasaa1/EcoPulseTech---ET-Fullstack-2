package cl.ecopulsetech.entity;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import lombok.AccessLevel;
import lombok.NoArgsConstructor;

@Entity
@Table(name = "mensajes_contacto")
@NoArgsConstructor(access = AccessLevel.PROTECTED)
public class MensajeContacto {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(columnDefinition = "INTEGER")
    private Long id;

    @Column(nullable = false, length = 100)
    private String nombre;

    @Column(nullable = false, length = 100)
    private String email;

    @Column(nullable = false, length = 16)
    private String motivo;

    @Column(nullable = false, length = 500)
    private String mensaje;

    public MensajeContacto(String nombre, String email, String motivo, String mensaje) {
        this.nombre = nombre;
        this.email = email;
        this.motivo = motivo;
        this.mensaje = mensaje;
    }
}
