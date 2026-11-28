package com.universidad.estudiantes.dto;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;

public record EstudianteRequest(

        @NotBlank(message = "El nombre es obligatorio")
        @Size(max = 80, message = "El nombre no puede superar los 80 caracteres")
        String nombre,

        @NotBlank(message = "El apellido es obligatorio")
        @Size(max = 80, message = "El apellido no puede superar los 80 caracteres")
        String apellido,

        @NotBlank(message = "El documento es obligatorio")
        @Size(max = 20, message = "El documento no puede superar los 20 caracteres")
        String documento,

        @NotBlank(message = "El correo es obligatorio")
        @Email(message = "El correo no tiene un formato válido")
        @Size(max = 120, message = "El correo no puede superar los 120 caracteres")
        String email,

        @NotBlank(message = "La carrera es obligatoria")
        @Size(max = 100, message = "La carrera no puede superar los 100 caracteres")
        String carrera,

        @NotNull(message = "El semestre es obligatorio")
        @Min(value = 1, message = "El semestre debe ser mayor o igual a 1")
        @Max(value = 20, message = "El semestre debe ser menor o igual a 20")
        Integer semestre
) {
}
