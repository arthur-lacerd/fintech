package com.arthur.fintech.controller;
import com.arthur.fintech.dto.LoginRequest;
import com.arthur.fintech.service.UsuarioService;

import jakarta.validation.Valid;

import com.arthur.fintech.model.Usuario;

import org.springframework.web.bind.annotation.RestController;

import org.springframework.web.bind.annotation.RequestMapping;

import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.http.HttpStatus;

import java.util.List;


import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;

import org.springframework.web.bind.annotation.RequestBody;


@RestController 
@RequestMapping ("/api/usuario")

public class UsuarioController {

    private final UsuarioService service;

    public UsuarioController(UsuarioService service){
        this.service = service;
    
    }

    @PostMapping
    @ResponseStatus (HttpStatus.CREATED)
    public Usuario save(@Valid @RequestBody Usuario usuario){

        return service.save(usuario);


    }

    @GetMapping("/{id}")
    @ResponseStatus (HttpStatus.OK)
    public Usuario findBydUd(@PathVariable Long id){
        
        return service.findById(id);
    }

    @GetMapping
    @ResponseStatus(HttpStatus.OK)
    public List<Usuario> findAll(){
        
        return service.findAll();

    }
    

    @PutMapping ("/{id}")
    @ResponseStatus (HttpStatus.CREATED)
    public Usuario update(@PathVariable Long id,@Valid @RequestBody Usuario usuario){
        return service.update(id, usuario);

    }

    @DeleteMapping ("/{id}")
    @ResponseStatus (HttpStatus.OK)
    public void delete(@PathVariable Long id){
            service.delete(id);
    }

    
    @PostMapping("/login")
    @ResponseStatus (HttpStatus.OK)
    public Usuario login(@Valid @RequestBody  LoginRequest loginRequest) {


        return service.login(loginRequest.email(), loginRequest.senha());
    }
    

}
