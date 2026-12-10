package cl.ecopulsetech.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Positive;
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
        String imagen,

        @NotBlank(message = "La descripción es obligatoria.")
        @Size(max = 1000, message = "La descripción admite hasta 1000 caracteres.")
        String descripcion
) {
}
