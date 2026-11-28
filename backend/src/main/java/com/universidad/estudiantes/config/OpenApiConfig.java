package com.universidad.estudiantes.config;

import io.swagger.v3.oas.models.OpenAPI;
import io.swagger.v3.oas.models.info.Info;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

@Configuration
public class OpenApiConfig {

    @Bean
    public OpenAPI apiEstudiantes() {
        return new OpenAPI()
                .info(new Info()
                        .title("API de Estudiantes")
                        .description("API REST para registrar, consultar, actualizar y eliminar estudiantes.")
                        .version("1.0.0"));
    }
}
