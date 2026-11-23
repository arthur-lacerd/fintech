package com.arthur.fintech.controller;

import com.arthur.fintech.service.CategoriaService;

import jakarta.validation.Valid;

import com.arthur.fintech.model.Categoria;

import org.springframework.web.bind.annotation.RestController;

import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.PostMapping;


import org.springframework.http.HttpStatus;

import java.util.List;


import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;


@RestController 
@RequestMapping ("/api/categoria")

public class CategoriaController {

    private final CategoriaService service;

    public CategoriaController( CategoriaService service){
        this.service = service;
    
    }

    @PostMapping
    @ResponseStatus (HttpStatus.CREATED)
    public Categoria save(@Valid @RequestBody Categoria categoria){
        return service.save(categoria);

    }

    @GetMapping("/{id}")
    @ResponseStatus (HttpStatus.OK)
    public Categoria findBydUd(@PathVariable Long id){
        return service.findById(id);
    }

    @GetMapping
    @ResponseStatus(HttpStatus.OK)
    public List<Categoria> findAll(@RequestParam (required = false)Long idUsuario){
        if (idUsuario != null){
            return service.findByUsuario(idUsuario);
        }

        return service.findAll();


    }

    @PutMapping ("/{id}")
    @ResponseStatus (HttpStatus.CREATED)
    public Categoria update(@PathVariable Long id, @Valid @RequestBody Categoria categoria){
        return service.update(id, categoria);

    }

    @DeleteMapping ("/{id}")
    @ResponseStatus (HttpStatus.OK)
    public void delete(@PathVariable Long id){
        service.delete(id);
    }
}
