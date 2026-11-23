package com.arthur.fintech.service;

import com.arthur.fintech.exception.EntityNotFoundException;
import com.arthur.fintech.model.Movimentacao;
import com.arthur.fintech.repository.MovimentacaoRepository;

import java.util.List;


import org.springframework.stereotype.Service;

@Service
public class MovimentacaoService {
    private final MovimentacaoRepository repo;

    public MovimentacaoService (MovimentacaoRepository repo){
        this.repo = repo;
    }


    public Movimentacao save (Movimentacao movimentacao){
        return repo.save(movimentacao);
    }

    public Movimentacao findById (Long id){
        return repo.findById(id).orElseThrow(() -> new EntityNotFoundException("Nao foi possivel uma Movimentacao com esse id"));
    }

    public List<Movimentacao> findAll(){
        return repo.findAll();
    }

    public List<Movimentacao> findByUsuario(Long idUsuario) {
        return repo.findByIdUsuarioOrderByDataMovimentacaoDesc(idUsuario);
    }

    public Movimentacao update(Long id, Movimentacao movimentacao){
        findById(id);
        movimentacao.setId(id);
        return repo.save(movimentacao);
    }

    public void delete (Long id){
        repo.deleteById(id);
    }
}
