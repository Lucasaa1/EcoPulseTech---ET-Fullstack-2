package cl.ecopulsetech.controller;

import cl.ecopulsetech.dto.ContactoSolicitud;
import cl.ecopulsetech.service.ContactoService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/contacto")
@RequiredArgsConstructor
public class ContactoController {
    private final ContactoService servicio;

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public void registrar(@Valid @RequestBody ContactoSolicitud solicitud) {
        servicio.registrar(solicitud);
    }
}
