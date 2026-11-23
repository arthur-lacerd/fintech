package com.arthur.fintech.controller;

import com.arthur.fintech.service.MovimentacaoService;

import jakarta.validation.Valid;

import com.arthur.fintech.model.Movimentacao;

import org.springframework.web.bind.annotation.RestController;

import org.springframework.web.bind.annotation.RequestMapping;

import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.PostMapping;


import org.springframework.http.HttpStatus;

import java.util.List;


import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;

@RestController 
@RequestMapping ("/api/movimentacao")

public class MovimentacaoController {

    private final MovimentacaoService service;

    public MovimentacaoController(MovimentacaoService service){
        this.service = service;
    
    }

    @PostMapping
    @ResponseStatus (HttpStatus.CREATED)
    public Movimentacao save(@Valid @RequestBody Movimentacao Movimentacao){
        return service.save(Movimentacao);


    }

    @GetMapping("/{id}")
    @ResponseStatus (HttpStatus.OK)
    public Movimentacao findBydUd(@PathVariable Long id){
        return service.findById(id);
    }

    @GetMapping
    @ResponseStatus  (HttpStatus.OK)
    public List<Movimentacao> findAll (@RequestParam (required = false) Long idUsuario){
        if (idUsuario != null) {
            return service.findByUsuario(idUsuario);
        }
            
        return service.findAll();

    }

    @PutMapping ("/{id}")
    @ResponseStatus (HttpStatus.CREATED)
    public Movimentacao update(@PathVariable Long id, @Valid @RequestBody  Movimentacao Movimentacao){
        return service.update(id, Movimentacao);

    }

    @DeleteMapping ("/{id}")
    @ResponseStatus (HttpStatus.OK)
    public void delete(@PathVariable Long id){
        service.delete(id);
    }
}
