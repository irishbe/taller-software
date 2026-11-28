package com.universidad.estudiantes.service;

import com.universidad.estudiantes.dto.CalificacionRequest;
import com.universidad.estudiantes.dto.CalificacionResponse;
import com.universidad.estudiantes.dto.CursoRequest;
import com.universidad.estudiantes.dto.CursoResponse;
import com.universidad.estudiantes.entity.Calificacion;
import com.universidad.estudiantes.entity.Curso;
import com.universidad.estudiantes.entity.Estudiante;
import com.universidad.estudiantes.entity.Usuario;
import com.universidad.estudiantes.exception.DatosDuplicadosException;
import com.universidad.estudiantes.exception.RecursoNoEncontradoException;
import com.universidad.estudiantes.repository.CalificacionRepository;
import com.universidad.estudiantes.repository.CursoRepository;
import com.universidad.estudiantes.repository.EstudianteRepository;
import com.universidad.estudiantes.repository.UsuarioRepository;
import org.springframework.security.access.AccessDeniedException;
import org.springframework.security.core.Authentication;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
public class CursoService {

    private final CursoRepository cursoRepository;
    private final CalificacionRepository calificacionRepository;
    private final EstudianteRepository estudianteRepository;
    private final UsuarioRepository usuarioRepository;

    public CursoService(
            CursoRepository cursoRepository,
            CalificacionRepository calificacionRepository,
            EstudianteRepository estudianteRepository,
            UsuarioRepository usuarioRepository) {
        this.cursoRepository = cursoRepository;
        this.calificacionRepository = calificacionRepository;
        this.estudianteRepository = estudianteRepository;
        this.usuarioRepository = usuarioRepository;
    }

    @Transactional(readOnly = true)
    public List<CursoResponse> listar() {
        return cursoRepository.findAllByOrderByNombreAsc()
                .stream()
                .map(CursoResponse::desde)
                .toList();
    }

    @Transactional
    public CursoResponse crear(CursoRequest request) {
        if (cursoRepository.findAll().stream()
                .anyMatch(curso -> curso.getCodigo().equalsIgnoreCase(request.codigo()))) {
            throw new DatosDuplicadosException(
                    "Ya existe un curso con el código " + request.codigo());
        }

        Curso curso = new Curso();
        curso.setCodigo(request.codigo().trim().toUpperCase());
        curso.setNombre(request.nombre().trim());
        curso.setCreditos(request.creditos());
        curso.setSemestre(request.semestre());

        if (request.docenteUsername() != null && !request.docenteUsername().isBlank()) {
            Usuario docente = usuarioRepository.findByUsername(request.docenteUsername().trim())
                    .orElseThrow(() -> new RecursoNoEncontradoException(
                            "No existe un docente con el usuario " + request.docenteUsername()));
            curso.setDocente(docente);
        }

        return CursoResponse.desde(cursoRepository.save(curso));
    }

    @Transactional(readOnly = true)
    public List<CalificacionResponse> listarCalificaciones(Long cursoId) {
        buscarCurso(cursoId);

        return calificacionRepository.findByCurso_IdOrderByIdDesc(cursoId)
                .stream()
                .map(CalificacionResponse::desde)
                .toList();
    }

    @Transactional
    public CalificacionResponse registrarCalificacion(Long cursoId, CalificacionRequest request) {
        Curso curso = buscarCurso(cursoId);

        Estudiante estudiante = estudianteRepository.findById(request.estudianteId())
                .orElseThrow(() -> new RecursoNoEncontradoException(
                        "No existe un estudiante con el id " + request.estudianteId()));

        if (calificacionRepository.existsByCurso_IdAndEstudiante_Id(cursoId, estudiante.getId())) {
            throw new DatosDuplicadosException(
                    "El estudiante ya tiene una calificación registrada en este curso");
        }

        Calificacion calificacion = new Calificacion();
        calificacion.setCurso(curso);
        calificacion.setEstudiante(estudiante);
        calificacion.setNota(request.nota());

        return CalificacionResponse.desde(calificacionRepository.save(calificacion));
    }

    @Transactional(readOnly = true)
    public List<CalificacionResponse> misCalificaciones(String username) {
        Usuario usuario = usuarioRepository.findByUsername(username)
                .orElseThrow(() -> new RecursoNoEncontradoException(
                        "No existe un usuario con el nombre " + username));

        Estudiante estudiante = estudianteRepository.findByEmail(usuario.getEmail()).orElse(null);

        if (estudiante == null) {
            return List.of();
        }

        return calificacionRepository.findByEstudiante_IdOrderByIdDesc(estudiante.getId())
                .stream()
                .map(CalificacionResponse::desde)
                .toList();
    }

    public void verificarAccesoAlCurso(Long cursoId, Authentication authentication) {
        Curso curso = buscarCurso(cursoId);

        if (esAdministrador(authentication)) {
            return;
        }

        boolean esDocenteDelCurso = authentication.getAuthorities().stream()
                .anyMatch(authority -> authority.getAuthority().equals("ROLE_DOCENTE"))
                && curso.getDocente() != null
                && curso.getDocente().getUsername().equals(authentication.getName());

        if (!esDocenteDelCurso) {
            throw new AccessDeniedException(
                    "Solo el docente del curso o un administrador pueden administrarlo");
        }
    }

    private boolean esAdministrador(Authentication authentication) {
        return authentication.getAuthorities().stream()
                .anyMatch(authority -> authority.getAuthority().equals("ROLE_ADMINISTRADOR"));
    }

    private Curso buscarCurso(Long id) {
        return cursoRepository.findById(id)
                .orElseThrow(() -> new RecursoNoEncontradoException(
                        "No existe un curso con el id " + id));
    }
}
