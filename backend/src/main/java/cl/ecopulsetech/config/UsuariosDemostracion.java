package cl.ecopulsetech.config;

import cl.ecopulsetech.service.UsuarioService;
import lombok.RequiredArgsConstructor;
import org.springframework.boot.ApplicationArguments;
import org.springframework.boot.ApplicationRunner;
import org.springframework.core.env.Environment;
import org.springframework.context.annotation.Profile;
import org.springframework.stereotype.Component;

@Component
@Profile("demo")
@RequiredArgsConstructor
public class UsuariosDemostracion implements ApplicationRunner {
    private final UsuarioService servicio;
    private final Environment entorno;

    @Override
    public void run(ApplicationArguments args) {
        servicio.inicializarDemostracion(
                entorno.getProperty("ECOPULSE_DEMO_ADMIN_PASSWORD", "admin"),
                entorno.getProperty("ECOPULSE_DEMO_CLIENTE_PASSWORD", "cliente"));
    }
}
