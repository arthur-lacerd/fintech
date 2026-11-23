package com.arthur.fintech.repository;

import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

import com.arthur.fintech.model.Usuario;


public interface UsuarioRepository extends JpaRepository<Usuario, Long> {
   Optional<Usuario> findByEmail(String email);

}

