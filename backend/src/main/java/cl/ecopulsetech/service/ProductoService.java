package cl.ecopulsetech.service;

import cl.ecopulsetech.dto.ProductoSolicitud;
import cl.ecopulsetech.entity.Producto;
import cl.ecopulsetech.exception.ProductoNoEncontradoException;
import cl.ecopulsetech.repository.ProductoRepository;
import java.util.List;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
@Transactional(readOnly = true)
public class ProductoService {
    private final ProductoRepository repositorio;

    public List<Producto> listar() {
        return repositorio.findAll(Sort.by("id"));
    }

    public Producto obtener(long id) {
        return repositorio.findById(id).orElseThrow(() -> new ProductoNoEncontradoException(id));
    }

    @Transactional
    public Producto crear(ProductoSolicitud solicitud) {
        return repositorio.save(new Producto(
                solicitud.nombre(), solicitud.precio(), solicitud.imagen(), solicitud.descripcion()));
    }

    @Transactional
    public Producto actualizar(long id, ProductoSolicitud solicitud) {
        Producto producto = obtener(id);
        producto.actualizar(solicitud.nombre(), solicitud.precio(), solicitud.imagen(), solicitud.descripcion());
        return producto;
    }

    @Transactional
    public void eliminar(long id) {
        repositorio.delete(obtener(id));
    }
}
