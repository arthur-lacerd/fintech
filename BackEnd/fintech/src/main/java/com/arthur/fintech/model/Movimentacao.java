package com.arthur.fintech.model;

import java.math.BigDecimal;
import java.time.LocalDate;

import com.arthur.fintech.tipo.TipoMovimentacao;
import com.arthur.fintech.tipo.TipoRecorrencia;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Positive;
import jakarta.validation.constraints.Size;
@Entity 
@Table (name = "T_FIT_MOVIMENTACAO")

public class Movimentacao {
    @Id 
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column (name = "ID_MOVIMENTACAO")
    long id;

    @Column (name="ID_USUARIO", nullable = false)
    Long idUsuario;

    @Column (name = "ID_CATEGORIA", nullable = false)
    Long idCategoria;

    @NotBlank 
    @Size (max = 100)
    @Column (name = "NM_MOVIMENTACAO",nullable = false, length = 100)
    String nome;

    @NotNull 
    @Positive 
    @Column (name = "VL_MOVIMENTACAO", nullable = false, precision = 10, scale = 2)
    BigDecimal valor;

    @Enumerated (EnumType.STRING)
    @Column (name = "TP_MOVIMENTACAO")
    TipoMovimentacao tipoMovimentacao;
    
    @Column (name = "TP_RECORRENCIA")
    @Enumerated (EnumType.STRING)
    TipoRecorrencia tipoRecorrencia;

    @NotNull
    @Column(name = "DT_MOVIMENTACAO", nullable = false)
    LocalDate dataMovimentacao;

    // contrutor vazio
    public Movimentacao(){}

    // construtor completo
    public Movimentacao(long id, long idUsuario, Long idCategoria, String nome, BigDecimal valor){
        this.id = id;
        this.idUsuario = idUsuario;
        this.idCategoria = idCategoria;
        this.nome = nome;
        this.valor = valor;


    }

    // contrutor sem id
    public Movimentacao(long idUsuario, Long idCategoria, String nome, BigDecimal valor){
        this(0, idUsuario, idCategoria, nome, valor);
    }


    // region getters e setters

    // setters
    public void setDataMovimentacao(LocalDate dataMovimentacao) {
        this.dataMovimentacao = dataMovimentacao;
    }
    
    public void setIdCategoria(Long idCategoria) {
        this.idCategoria = idCategoria;
    }
    public void setId(long id) {
        this.id = id;
    }
    public void setIdUsuario(Long idUsuario) {
        this.idUsuario = idUsuario;
    }
    public void setNome(String nome) {
        this.nome = nome;
    }
    public void setTipoMovimentacao(TipoMovimentacao tipoMovimentacao) {
        this.tipoMovimentacao = tipoMovimentacao;
    }
    public void setTipoRecorrencia(TipoRecorrencia tipoRecorrencia) {
        this.tipoRecorrencia = tipoRecorrencia;
    }
    public void setValor(BigDecimal valor) {
        this.valor = valor;
    }

    // getters
    public LocalDate getDataMovimentacao() {
        return dataMovimentacao;
    }
    
    public Long getIdCategoria() {
        return idCategoria;
    }
    public long getId() {
        return id;
    }
    public Long getIdUsuario() {
        return idUsuario;
    }
    public String getNome() {
        return nome;
    }
    public TipoMovimentacao getTipoMovimentacao() {
        return tipoMovimentacao;
    }
    public TipoRecorrencia getTipoRecorrencia() {
        return tipoRecorrencia;
    }
    public BigDecimal getValor() {
        return valor;
    }

    // endregion


}   
