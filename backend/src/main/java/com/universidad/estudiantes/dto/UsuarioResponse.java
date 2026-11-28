package com.universidad.estudiantes.dto;

import com.universidad.estudiantes.entity.Usuario;

public record UsuarioResponse(
        Long id,
        String username,
        String nombre,
        String email,
        String rol
) {

    public static UsuarioResponse desde(Usuario usuario) {
        return new UsuarioResponse(
                usuario.getId(),
                usuario.getUsername(),
                usuario.getNombre(),
                usuario.getEmail(),
                usuario.getRol().name()
        );
    }
}
