package com.arthur.fintech.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.arthur.fintech.model.Categoria;
import java.util.List;

public interface CategoriaRepository extends JpaRepository<Categoria, Long> {
     List<Categoria> findByIdUsuarioOrderByNomeAsc(Long idUsuario);
}
