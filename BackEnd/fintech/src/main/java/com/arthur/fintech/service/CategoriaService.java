package com.arthur.fintech.service;

import com.arthur.fintech.exception.EntityNotFoundException;
import com.arthur.fintech.model.Categoria;
import com.arthur.fintech.repository.CategoriaRepository;

import java.util.List;


import org.springframework.stereotype.Service;

@Service
public class CategoriaService {
    private final CategoriaRepository repo;

    public CategoriaService (CategoriaRepository repo){
        this.repo = repo;
    }


    public Categoria save (Categoria categoria){
        return repo.save(categoria);
    }

    public Categoria findById (Long id){
        return repo.findById(id).orElseThrow(() -> new EntityNotFoundException("Nao foi possivel encontrar uma Categoria com esse id"));
    }

    public List<Categoria> findAll(){
        return repo.findAll();
    }

    public Categoria update(Long id, Categoria categoria){
        findById(id);
        categoria.setId(id);
        return repo.save(categoria);
    }

    public void delete (Long id){
        repo.deleteById(id);
    }

    public List<Categoria> findByUsuario(Long idUsuario){
        return repo.findByIdUsuarioOrderByNomeAsc(idUsuario);
    }
}
