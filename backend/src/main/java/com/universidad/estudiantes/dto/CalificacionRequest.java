package com.universidad.estudiantes.dto;

import jakarta.validation.constraints.DecimalMax;
import jakarta.validation.constraints.DecimalMin;
import jakarta.validation.constraints.NotNull;

import java.math.BigDecimal;

public record CalificacionRequest(

        @NotNull(message = "El estudiante es obligatorio")
        Long estudianteId,

        @NotNull(message = "La nota es obligatoria")
        @DecimalMin(value = "0.0", message = "La nota no puede ser menor a 0")
        @DecimalMax(value = "100.0", message = "La nota no puede ser mayor a 100")
        BigDecimal nota
) {
}
