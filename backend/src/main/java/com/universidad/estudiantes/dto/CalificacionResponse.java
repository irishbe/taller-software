package com.universidad.estudiantes.dto;

import com.universidad.estudiantes.entity.Calificacion;

import java.math.BigDecimal;
import java.time.LocalDateTime;

public record CalificacionResponse(
        Long id,
        String cursoCodigo,
        String cursoNombre,
        String estudianteNombre,
        String estudianteDocumento,
        BigDecimal nota,
        LocalDateTime fechaRegistro
) {

    public static CalificacionResponse desde(Calificacion calificacion) {
        return new CalificacionResponse(
                calificacion.getId(),
                calificacion.getCurso().getCodigo(),
                calificacion.getCurso().getNombre(),
                calificacion.getEstudiante().getNombre() + " " + calificacion.getEstudiante().getApellido(),
                calificacion.getEstudiante().getDocumento(),
                calificacion.getNota(),
                calificacion.getFechaRegistro()
        );
    }
}
