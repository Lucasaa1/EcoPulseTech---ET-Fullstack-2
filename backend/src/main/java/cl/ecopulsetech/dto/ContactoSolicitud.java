package cl.ecopulsetech.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;

public record ContactoSolicitud(
        @NotBlank(message = "El nombre completo es obligatorio.")
        @Size(max = 100, message = "El nombre admite hasta 100 caracteres.")
        String nombre,

        @NotBlank(message = "El correo electrónico es obligatorio.")
        @Size(max = 100, message = "El correo admite hasta 100 caracteres.")
        @Pattern(regexp = "[^\\s@]+@(duoc\\.cl|profesor\\.duoc\\.cl|gmail\\.com)", flags = Pattern.Flag.CASE_INSENSITIVE,
                message = "Utilice un correo @duoc.cl, @profesor.duoc.cl o @gmail.com.")
        String email,

        @NotBlank(message = "Seleccione un motivo de contacto.")
        @Pattern(regexp = "consulta|producto|pedido", message = "Seleccione un motivo de contacto válido.")
        String motivo,

        @NotBlank(message = "El mensaje es obligatorio.")
        @Size(max = 500, message = "El mensaje admite hasta 500 caracteres.")
        String mensaje
) {
    public ContactoSolicitud {
        nombre = limpiar(nombre);
        email = limpiar(email);
        motivo = limpiar(motivo);
        mensaje = limpiar(mensaje);
    }

    private static String limpiar(String valor) {
        return valor == null ? null : valor.strip();
    }
}
