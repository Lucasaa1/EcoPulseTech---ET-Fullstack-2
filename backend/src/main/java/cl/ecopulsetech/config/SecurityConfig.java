package cl.ecopulsetech.config;

import com.fasterxml.jackson.databind.ObjectMapper;
import jakarta.servlet.DispatcherType;
import jakarta.servlet.http.HttpServletResponse;
import java.io.IOException;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.http.HttpMethod;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ProblemDetail;
import org.springframework.security.config.Customizer;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.http.SessionCreationPolicy;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.security.web.csrf.CsrfException;

@Configuration
public class SecurityConfig {
    @Bean
    PasswordEncoder passwordEncoder() {
        return new BCryptPasswordEncoder();
    }

    @Bean
    SecurityFilterChain apiSecurity(HttpSecurity http, ObjectMapper json) throws Exception {
        return http
                .cors(Customizer.withDefaults())
                .csrf(Customizer.withDefaults())
                .sessionManagement(session -> session
                        .sessionCreationPolicy(SessionCreationPolicy.IF_REQUIRED)
                        .sessionFixation(fixation -> fixation.changeSessionId()))
                .requestCache(cache -> cache.disable())
                .authorizeHttpRequests(auth -> auth
                        .dispatcherTypeMatchers(DispatcherType.ERROR).permitAll()
                        .requestMatchers(HttpMethod.GET, "/api/auth/csrf", "/api/productos", "/api/productos/{id}").permitAll()
                        .requestMatchers(HttpMethod.HEAD, "/api/productos", "/api/productos/{id}").permitAll()
                        .requestMatchers(HttpMethod.POST, "/api/auth/login", "/api/contacto").permitAll()
                        .requestMatchers(HttpMethod.GET, "/api/auth/me").authenticated()
                        .requestMatchers(HttpMethod.POST, "/api/productos").hasRole("ADMIN")
                        .requestMatchers(HttpMethod.PUT, "/api/productos/{id}").hasRole("ADMIN")
                        .requestMatchers(HttpMethod.DELETE, "/api/productos/{id}").hasRole("ADMIN")
                        .anyRequest().denyAll())
                .exceptionHandling(errors -> errors
                        .authenticationEntryPoint((request, response, cause) ->
                                problema(json, response, HttpStatus.UNAUTHORIZED, "Debes iniciar sesión."))
                        .accessDeniedHandler((request, response, cause) -> {
                            boolean csrfInvalido = cause instanceof CsrfException;
                            var problema = ProblemDetail.forStatusAndDetail(HttpStatus.FORBIDDEN, csrfInvalido
                                        ? "El token CSRF es obligatorio y debe pertenecer a esta sesión."
                                        : "Tu usuario no tiene permiso para realizar esta operación.");
                            if (csrfInvalido) {
                                problema.setProperty("codigo", "CSRF_INVALIDO");
                            }
                            escribirProblema(json, response, problema);
                        }))
                .formLogin(login -> login
                        .loginPage("/api/auth/login")
                        .loginProcessingUrl("/api/auth/login")
                        .successHandler((request, response, auth) -> response.setStatus(HttpServletResponse.SC_NO_CONTENT))
                        .failureHandler((request, response, cause) ->
                                problema(json, response, HttpStatus.UNAUTHORIZED, "Credenciales inválidas.")))
                .logout(logout -> logout
                        .logoutUrl("/api/auth/logout")
                        .deleteCookies("JSESSIONID")
                        .logoutSuccessHandler((request, response, auth) ->
                                response.setStatus(HttpServletResponse.SC_NO_CONTENT)))
                .build();
    }

    private static void problema(ObjectMapper json, HttpServletResponse response, HttpStatus estado, String detalle)
            throws IOException {
        escribirProblema(json, response, ProblemDetail.forStatusAndDetail(estado, detalle));
    }

    private static void escribirProblema(ObjectMapper json, HttpServletResponse response, ProblemDetail problema)
            throws IOException {
        response.setStatus(problema.getStatus());
        response.setContentType(MediaType.APPLICATION_PROBLEM_JSON_VALUE);
        json.writeValue(response.getOutputStream(), problema);
    }
}
