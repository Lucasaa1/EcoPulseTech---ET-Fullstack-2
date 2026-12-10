package cl.ecopulsetech.service;

import cl.ecopulsetech.entity.Usuario;
import cl.ecopulsetech.entity.Usuario.Rol;
import cl.ecopulsetech.repository.UsuarioRepository;
import java.nio.charset.StandardCharsets;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.userdetails.User;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
public class UsuarioService implements UserDetailsService {
    private final UsuarioRepository repositorio;
    private final PasswordEncoder encoder;

    @Override
    @Transactional(readOnly = true)
    public UserDetails loadUserByUsername(String username) {
        Usuario usuario = repositorio.findByUsername(username)
                .orElseThrow(() -> new UsernameNotFoundException("Usuario inexistente."));
        return User.withUsername(usuario.getUsername())
                .password(usuario.getPasswordHash())
                .roles(usuario.getRol().name())
                .build();
    }

    @Transactional
    public void inicializarDemostracion(String claveAdmin, String claveCliente) {
        crearSiFalta("admin", claveAdmin, Rol.ADMIN);
        crearSiFalta("cliente", claveCliente, Rol.CLIENTE);
    }

    private void crearSiFalta(String username, String clave, Rol rol) {
        if (clave == null || clave.isBlank() || repositorio.existsByUsername(username)) {
            return;
        }
        if (clave.getBytes(StandardCharsets.UTF_8).length > 72) {
            throw new IllegalArgumentException("La clave de demostración excede los 72 bytes de BCrypt: " + username);
        }
        repositorio.save(new Usuario(username, encoder.encode(clave), rol));
    }
}
