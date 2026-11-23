package com.arthur.fintech.service;


import com.arthur.fintech.exception.EntityNotFoundException;
import com.arthur.fintech.model.Meta;
import com.arthur.fintech.repository.MetaRepository;

import java.util.List;


import org.springframework.stereotype.Service;

@Service
public class MetaService {
    private final MetaRepository repo;

    public MetaService (MetaRepository repo){
        this.repo = repo;
    }


    public Meta save (Meta Meta){
        return repo.save(Meta);
    }

    public Meta findById (Long id){
        return repo.findById(id).orElseThrow(() -> new EntityNotFoundException("Nao foi possivel uma Meta com esse id"));
    }

    public List<Meta> findAll(){
        return repo.findAll();
    }

    public Meta update(Long id, Meta Meta){
        findById(id);
        Meta.setId(id);
        return repo.save(Meta);
    }

    public void delete (Long id){
        repo.deleteById(id);
    }
}
