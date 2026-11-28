package com.universidad.estudiantes.config;

import com.universidad.estudiantes.entity.Calificacion;
import com.universidad.estudiantes.entity.Curso;
import com.universidad.estudiantes.entity.Estudiante;
import com.universidad.estudiantes.entity.Rol;
import com.universidad.estudiantes.entity.Usuario;
import com.universidad.estudiantes.repository.CalificacionRepository;
import com.universidad.estudiantes.repository.CursoRepository;
import com.universidad.estudiantes.repository.EstudianteRepository;
import com.universidad.estudiantes.repository.UsuarioRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;

@Component
public class DataInitializer implements CommandLineRunner {

    private final UsuarioRepository usuarioRepository;
    private final CursoRepository cursoRepository;
    private final CalificacionRepository calificacionRepository;
    private final EstudianteRepository estudianteRepository;
    private final PasswordEncoder passwordEncoder;

    public DataInitializer(
            UsuarioRepository usuarioRepository,
            CursoRepository cursoRepository,
            CalificacionRepository calificacionRepository,
            EstudianteRepository estudianteRepository,
            PasswordEncoder passwordEncoder) {
        this.usuarioRepository = usuarioRepository;
        this.cursoRepository = cursoRepository;
        this.calificacionRepository = calificacionRepository;
        this.estudianteRepository = estudianteRepository;
        this.passwordEncoder = passwordEncoder;
    }

    @Override
    @Transactional
    public void run(String... args) {
        if (usuarioRepository.count() == 0) {
            crearUsuarios();
        }

        if (cursoRepository.count() == 0) {
            crearCursosYCalificaciones();
        }
    }

    private void crearUsuarios() {
        usuarioRepository.save(crearUsuario("admin", "admin123", "Iris Hanampa", "admin@universidad.edu", Rol.ADMINISTRADOR));
        usuarioRepository.save(crearUsuario("docente", "docente123", "Carlos Ramírez", "carlos.ramirez@universidad.edu", Rol.DOCENTE));
        usuarioRepository.save(crearUsuario("lucia", "docente123", "Lucía Torres", "lucia.torres@universidad.edu", Rol.DOCENTE));
        usuarioRepository.save(crearUsuario("estudiante", "estudiante123", "Ana Pérez", "ana.perez@universidad.edu", Rol.ESTUDIANTE));
    }

    private Usuario crearUsuario(String username, String password, String nombre, String email, Rol rol) {
        Usuario usuario = new Usuario(username, passwordEncoder.encode(password), nombre, email, rol);
        return usuarioRepository.save(usuario);
    }

    private void crearCursosYCalificaciones() {
        Usuario docente = usuarioRepository.findByUsername("docente").orElse(null);
        Usuario lucia = usuarioRepository.findByUsername("lucia").orElse(null);

        Curso programacion = cursoRepository.save(crearCurso("CS-101", "Programación I", 6, 1, docente));
        Curso algebra = cursoRepository.save(crearCurso("MAT-201", "Álgebra Lineal", 5, 2, docente));
        cursoRepository.save(crearCurso("FIS-110", "Física General", 4, 1, lucia));

        estudianteRepository.findByEmail("ana.perez@universidad.edu")
                .ifPresent(estudiante -> calificacionRepository.save(crearCalificacion(programacion, estudiante, "85.00")));
        estudianteRepository.findByEmail("ana.perez@universidad.edu")
                .ifPresent(estudiante -> calificacionRepository.save(crearCalificacion(algebra, estudiante, "78.00")));
        estudianteRepository.findByEmail("maria.quispe@universidad.edu")
                .ifPresent(estudiante -> calificacionRepository.save(crearCalificacion(programacion, estudiante, "91.00")));
    }

    private Curso crearCurso(String codigo, String nombre, Integer creditos, Integer semestre, Usuario docente) {
        Curso curso = new Curso();
        curso.setCodigo(codigo);
        curso.setNombre(nombre);
        curso.setCreditos(creditos);
        curso.setSemestre(semestre);
        curso.setDocente(docente);
        return curso;
    }

    private Calificacion crearCalificacion(Curso curso, Estudiante estudiante, String nota) {
        Calificacion calificacion = new Calificacion();
        calificacion.setCurso(curso);
        calificacion.setEstudiante(estudiante);
        calificacion.setNota(new BigDecimal(nota));
        return calificacionRepository.save(calificacion);
    }
}
