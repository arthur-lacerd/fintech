package com.arthur.fintech.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;
import com.arthur.fintech.model.Movimentacao;

public interface MovimentacaoRepository extends JpaRepository<Movimentacao, Long> {
    List<Movimentacao> findByIdUsuarioOrderByDataMovimentacaoDesc(Long idUsuario);
}

