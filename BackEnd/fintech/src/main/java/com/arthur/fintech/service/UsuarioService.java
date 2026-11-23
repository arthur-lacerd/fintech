package com.arthur.fintech.service;

import com.arthur.fintech.exception.EntityNotFoundException;
import com.arthur.fintech.exception.CredencialInvalidaException;
import com.arthur.fintech.model.Usuario;
import com.arthur.fintech.repository.UsuarioRepository;

import java.util.List;


import org.springframework.stereotype.Service;

@Service
public class UsuarioService {
    private final UsuarioRepository repo;

    public UsuarioService (UsuarioRepository repo){
        this.repo = repo;
    }


    public Usuario save (Usuario Usuario){
        return repo.save(Usuario);
    }

    public Usuario findById (Long id){
        return repo.findById(id).orElseThrow(() -> new EntityNotFoundException("Nao foi possivel um Usuario com esse id"));
    }

    public List<Usuario> findAll(){
        return repo.findAll();
    }

    public Usuario update(Long id, Usuario Usuario){
        findById(id);
        Usuario.setId(id);
        return repo.save(Usuario);
    }

    public void delete (Long id){
        repo.deleteById(id);
    }

    public Usuario findBydEmail(String email){
        return repo.findByEmail(email).orElseThrow(() -> new CredencialInvalidaException("Nao foi Possivel encontrar esse email"));
    }

    public Usuario login(String email, String senha){
        
        Usuario user = findBydEmail(email);
        if (user.getSenha().equals(senha)) {
            return user;
        } else { throw new CredencialInvalidaException("Senha Incorreta"); }

    }


}
