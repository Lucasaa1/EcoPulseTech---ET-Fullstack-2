package cl.ecopulsetech.config;

import java.nio.charset.StandardCharsets;
import lombok.RequiredArgsConstructor;
import org.springframework.boot.ApplicationArguments;
import org.springframework.boot.ApplicationRunner;
import org.springframework.core.io.ClassPathResource;
import org.springframework.core.io.support.EncodedResource;
import org.springframework.jdbc.core.ConnectionCallback;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.jdbc.datasource.init.ScriptUtils;
import org.springframework.stereotype.Component;
import org.springframework.transaction.annotation.Transactional;

@Component
@RequiredArgsConstructor
public class CatalogoInicial implements ApplicationRunner {
    private final JdbcTemplate jdbc;

    @Override
    @Transactional
    public void run(ApplicationArguments args) {
        int pendiente = jdbc.update("""
                INSERT INTO inicializaciones (clave) VALUES (?)
                ON CONFLICT(clave) DO NOTHING
                """, "catalogo-ev2");
        if (pendiente == 1) {
            var catalogo = new EncodedResource(new ClassPathResource("catalogo-ev2.sql"), StandardCharsets.UTF_8);
            jdbc.execute((ConnectionCallback<Void>) conexion -> {
                ScriptUtils.executeSqlScript(conexion, catalogo);
                return null;
            });
        }
    }
}
