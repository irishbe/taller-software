package com.universidad.estudiantes.dto;

import com.universidad.estudiantes.entity.Curso;

public record CursoResponse(
        Long id,
        String codigo,
        String nombre,
        Integer creditos,
        Integer semestre,
        String docente
) {

    public static CursoResponse desde(Curso curso) {
        return new CursoResponse(
                curso.getId(),
                curso.getCodigo(),
                curso.getNombre(),
                curso.getCreditos(),
                curso.getSemestre(),
                curso.getDocente() != null ? curso.getDocente().getNombre() : "Sin asignar"
        );
    }
}
