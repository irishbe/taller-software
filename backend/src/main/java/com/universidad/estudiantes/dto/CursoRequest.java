package com.universidad.estudiantes.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Positive;

public record CursoRequest(

        @NotBlank(message = "El código del curso es obligatorio")
        String codigo,

        @NotBlank(message = "El nombre del curso es obligatorio")
        String nombre,

        @NotNull(message = "Los créditos son obligatorios")
        @Positive(message = "Los créditos deben ser mayores a 0")
        Integer creditos,

        @NotNull(message = "El semestre es obligatorio")
        Integer semestre,

        String docenteUsername
) {
}
