package cl.ecopulsetech.service;

import cl.ecopulsetech.dto.ContactoSolicitud;
import cl.ecopulsetech.entity.MensajeContacto;
import cl.ecopulsetech.repository.MensajeContactoRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class ContactoService {
    private final MensajeContactoRepository repositorio;

    public void registrar(ContactoSolicitud solicitud) {
        repositorio.save(new MensajeContacto(solicitud.nombre(), solicitud.email(), solicitud.motivo(), solicitud.mensaje()));
    }
}
