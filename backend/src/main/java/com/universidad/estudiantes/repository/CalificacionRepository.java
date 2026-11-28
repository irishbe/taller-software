package com.universidad.estudiantes.repository;

import com.universidad.estudiantes.entity.Calificacion;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface CalificacionRepository extends JpaRepository<Calificacion, Long> {

    List<Calificacion> findByCurso_IdOrderByIdDesc(Long cursoId);

    List<Calificacion> findByEstudiante_IdOrderByIdDesc(Long estudianteId);

    boolean existsByCurso_IdAndEstudiante_Id(Long cursoId, Long estudianteId);
}
