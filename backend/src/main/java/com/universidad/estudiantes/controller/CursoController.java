package com.universidad.estudiantes.controller;

import com.universidad.estudiantes.dto.CalificacionRequest;
import com.universidad.estudiantes.dto.CalificacionResponse;
import com.universidad.estudiantes.dto.CursoRequest;
import com.universidad.estudiantes.dto.CursoResponse;
import com.universidad.estudiantes.service.CursoService;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.net.URI;
import java.util.List;

@RestController
@RequestMapping("/api")
public class CursoController {

    private final CursoService cursoService;

    public CursoController(CursoService cursoService) {
        this.cursoService = cursoService;
    }

    @GetMapping("/cursos")
    public List<CursoResponse> listarCursos() {
        return cursoService.listar();
    }

    @PostMapping("/cursos")
    public ResponseEntity<CursoResponse> crearCurso(@Valid @RequestBody CursoRequest request) {
        CursoResponse creado = cursoService.crear(request);
        return ResponseEntity.created(URI.create("/api/cursos/" + creado.id())).body(creado);
    }

    @GetMapping("/cursos/{id}/calificaciones")
    public List<CalificacionResponse> listarCalificaciones(
            @PathVariable Long id,
            Authentication authentication) {
        cursoService.verificarAccesoAlCurso(id, authentication);
        return cursoService.listarCalificaciones(id);
    }

    @PostMapping("/cursos/{id}/calificaciones")
    public ResponseEntity<CalificacionResponse> registrarCalificacion(
            @PathVariable Long id,
            @Valid @RequestBody CalificacionRequest request,
            Authentication authentication) {
        cursoService.verificarAccesoAlCurso(id, authentication);

        CalificacionResponse registrada = cursoService.registrarCalificacion(id, request);
        return ResponseEntity.created(URI.create("/api/cursos/" + id + "/calificaciones/" + registrada.id()))
                .body(registrada);
    }

    @GetMapping("/calificaciones/mias")
    public List<CalificacionResponse> misCalificaciones(Authentication authentication) {
        return cursoService.misCalificaciones(authentication.getName());
    }
}
