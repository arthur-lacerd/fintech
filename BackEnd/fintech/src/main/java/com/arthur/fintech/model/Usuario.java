package com.arthur.fintech.model;

import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;
import jakarta.persistence.Id;
import jakarta.persistence.Table;

import com.fasterxml.jackson.annotation.JsonProperty;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.validation.constraints.Pattern;;
@Entity 
@Table (name = "T_FIT_USUARIO")

public class Usuario {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "ID_USUARIO")
    private Long id;

    @NotBlank
    @Size(max = 100)
    @Column(name = "NM_USUARIO", nullable = false, length = 100)
    private String nome;

    @NotBlank
    @Pattern(regexp = "\\d{11}", message = "CPF deve ter 11 dígitos")
    @Column(name = "NR_CPF", nullable = false, length = 11, unique = true)
    private String cpf;

    @NotBlank
    @Email
    @Size(max = 150)
    @Column(name = "DS_EMAIL", nullable = false, length = 150, unique = true)
    private String email;

    @NotBlank
    @Size(min = 6, max = 250)
    @Column(name = "DS_SENHA", nullable = false, length = 250)
    @JsonProperty (access = JsonProperty.Access.WRITE_ONLY)
    private String senha;
    //construtor vazio
    public Usuario(){}

    // construtor completo
    public Usuario(long id, String nome, String cpf, String email, String senha){
        this.id = id;
        this.nome = nome;
        this.cpf = cpf;
        this.email = email;
        this.senha = senha;

    }

    // construtor sem id
    public Usuario(String nome, String cpf, String email, String senha){
        this(0, nome, cpf, email, senha);
    }

    // region getteres setters
    // getters
    public String getCpf() {
        return cpf;
    }
    public String getEmail() {
        return email;
    }
    public long getId() {
        return id;
    }
    public String getNome() {
        return nome;
    }
    public String getSenha() {
        return senha;
    }

    // setters
    public void setCpf(String cpf) {
        this.cpf = cpf;
    }
    public void setEmail(String email) {
        this.email = email;
    }
    public void setId(long id) {
        this.id = id;
    }
    public void setNome(String nome) {
        this.nome = nome;
    }
    public void setSenha(String senha) {
        this.senha = senha;
    }
    // endregion




}
