package cl.ecopulsetech.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Positive;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;

public record ProductoSolicitud(
        @NotBlank(message = "El nombre es obligatorio.")
        @Size(max = 120, message = "El nombre admite hasta 120 caracteres.")
        String nombre,

        @NotNull(message = "El precio es obligatorio.")
        @Positive(message = "El precio debe ser mayor que cero.")
        Integer precio,

        @NotBlank(message = "La imagen es obligatoria.")
        @Size(max = 500, message = "La imagen admite hasta 500 caracteres.")
        @Pattern(regexp = "(?:/images/(?:[A-Za-z0-9_-][A-Za-z0-9_.-]*/)*[A-Za-z0-9_-][A-Za-z0-9_.-]*\\.(?:[jJ][pP][eE]?[gG]|[pP][nN][gG]|[wW][eE][bB][pP]|[gG][iI][fF]|[sS][vV][gG]|[aA][vV][iI][fF])|[hH][tT][tT][pP][sS]?://[A-Za-z0-9](?:[A-Za-z0-9-]{0,61}[A-Za-z0-9])?(?:\\.[A-Za-z0-9](?:[A-Za-z0-9-]{0,61}[A-Za-z0-9])?)*(?::(?:[1-9][0-9]{0,3}|[1-5][0-9]{4}|6[0-4][0-9]{3}|65[0-4][0-9]{2}|655[0-2][0-9]|6553[0-5]))?(?:[/?#](?:[A-Za-z0-9._~!$&\\'()*+,;=:@/?#-]|%[0-9A-Fa-f]{2})*)?)",
                message = "Ingresa una ruta /images/ válida o una URL HTTP o HTTPS válida.")
        String imagen,

        @NotBlank(message = "La descripción es obligatoria.")
        @Size(max = 1000, message = "La descripción admite hasta 1000 caracteres.")
        String descripcion
) {
}
