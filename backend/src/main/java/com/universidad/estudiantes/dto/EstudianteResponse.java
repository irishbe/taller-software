package com.universidad.estudiantes.dto;

import com.universidad.estudiantes.entity.Estudiante;

import java.time.LocalDateTime;

public record EstudianteResponse(
        Long id,
        String nombre,
        String apellido,
        String documento,
        String email,
        String carrera,
        Integer semestre,
        LocalDateTime fechaRegistro
) {

    public static EstudianteResponse desde(Estudiante estudiante) {
        return new EstudianteResponse(
                estudiante.getId(),
                estudiante.getNombre(),
                estudiante.getApellido(),
                estudiante.getDocumento(),
                estudiante.getEmail(),
                estudiante.getCarrera(),
                estudiante.getSemestre(),
                estudiante.getFechaRegistro()
        );
    }
}
