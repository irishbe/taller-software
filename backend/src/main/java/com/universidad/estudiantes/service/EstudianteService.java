package com.universidad.estudiantes.service;

import com.universidad.estudiantes.dto.EstudianteRequest;
import com.universidad.estudiantes.dto.EstudianteResponse;
import com.universidad.estudiantes.entity.Estudiante;
import com.universidad.estudiantes.exception.DatosDuplicadosException;
import com.universidad.estudiantes.exception.RecursoNoEncontradoException;
import com.universidad.estudiantes.repository.EstudianteRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
public class EstudianteService {

    private final EstudianteRepository estudianteRepository;

    public EstudianteService(EstudianteRepository estudianteRepository) {
        this.estudianteRepository = estudianteRepository;
    }

    @Transactional(readOnly = true)
    public List<EstudianteResponse> listar() {
        return estudianteRepository.findAllByOrderByApellidoAscNombreAsc()
                .stream()
                .map(EstudianteResponse::desde)
                .toList();
    }

    @Transactional(readOnly = true)
    public EstudianteResponse obtenerPorId(Long id) {
        return EstudianteResponse.desde(buscarPorId(id));
    }

    @Transactional
    public EstudianteResponse crear(EstudianteRequest request) {
        validarDuplicados(request, null);

        Estudiante estudiante = new Estudiante();
        aplicarDatos(estudiante, request);

        return EstudianteResponse.desde(estudianteRepository.save(estudiante));
    }

    @Transactional
    public EstudianteResponse actualizar(Long id, EstudianteRequest request) {
        Estudiante estudiante = buscarPorId(id);
        validarDuplicados(request, id);
        aplicarDatos(estudiante, request);

        return EstudianteResponse.desde(estudianteRepository.save(estudiante));
    }

    @Transactional
    public void eliminar(Long id) {
        Estudiante estudiante = buscarPorId(id);
        estudianteRepository.delete(estudiante);
    }

    private Estudiante buscarPorId(Long id) {
        return estudianteRepository.findById(id)
                .orElseThrow(() -> new RecursoNoEncontradoException(
                        "No existe un estudiante con el id " + id));
    }

    private void validarDuplicados(EstudianteRequest request, Long id) {
        String documento = request.documento().trim();
        String email = request.email().trim().toLowerCase();

        boolean documentoDuplicado = id == null
                ? estudianteRepository.existsByDocumento(documento)
                : estudianteRepository.existsByDocumentoAndIdNot(documento, id);

        if (documentoDuplicado) {
            throw new DatosDuplicadosException(
                    "Ya existe un estudiante con el documento " + documento);
        }

        boolean emailDuplicado = id == null
                ? estudianteRepository.existsByEmail(email)
                : estudianteRepository.existsByEmailAndIdNot(email, id);

        if (emailDuplicado) {
            throw new DatosDuplicadosException(
                    "Ya existe un estudiante con el correo " + email);
        }
    }

    private void aplicarDatos(Estudiante estudiante, EstudianteRequest request) {
        estudiante.setNombre(request.nombre().trim());
        estudiante.setApellido(request.apellido().trim());
        estudiante.setDocumento(request.documento().trim());
        estudiante.setEmail(request.email().trim().toLowerCase());
        estudiante.setCarrera(request.carrera().trim());
        estudiante.setSemestre(request.semestre());
    }
}
