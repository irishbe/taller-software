package com.universidad.estudiantes.repository;

import com.universidad.estudiantes.entity.Estudiante;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface EstudianteRepository extends JpaRepository<Estudiante, Long> {

    List<Estudiante> findAllByOrderByApellidoAscNombreAsc();

    java.util.Optional<Estudiante> findByEmail(String email);

    boolean existsByDocumento(String documento);

    boolean existsByEmail(String email);

    boolean existsByDocumentoAndIdNot(String documento, Long id);

    boolean existsByEmailAndIdNot(String email, Long id);
}
