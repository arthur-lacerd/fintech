package com.arthur.fintech.model;

import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Positive;
import jakarta.validation.constraints.PositiveOrZero;
import jakarta.validation.constraints.Size;
import jakarta.persistence.Column;
import jakarta.persistence.Entity;

import java.math.BigDecimal;
import jakarta.validation.constraints.NotNull;

@Entity 
@Table (name="T_FIT_META")

public class Meta {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "ID_META")
    private Long id;

    @NotNull
    @Column(name = "ID_USUARIO", nullable = false)
    private Long idUsuario;

    @NotBlank
    @Size(max = 100)
    @Column(name = "NM_META", nullable = false, length = 100)
    private String nome;

    @Size(max = 255)
    @Column(name = "DS_META", length = 255)
    private String descricao;

    @NotNull
    @Positive
    @Column(name = "VL_META", nullable = false, precision = 10, scale = 2)
    private BigDecimal valorMeta;

    @PositiveOrZero
    @Column(name = "VL_INVESTIDO", precision = 10, scale = 2)
    private BigDecimal valorInvestido = BigDecimal.ZERO;
    
    public Meta(){} 
    // construtor completo
    public Meta(long id, long idUsuario, String nome, String descricao, BigDecimal valorMeta, BigDecimal valorInvestido){
        this.id = id;
        this.idUsuario = idUsuario;
        this.nome = nome;
        this.descricao = descricao;
        this.valorInvestido = valorInvestido;
        this.valorMeta = valorMeta;
    }
    // construtor sem descricao
    public Meta(long id, long idUsuario, String nome, BigDecimal valorMeta, BigDecimal valorInvestido){
        this(id, idUsuario, nome, "", valorMeta, valorInvestido);
        
    }
    // construtor sem descricao e sem id
    public Meta(long idUsuario, String nome, BigDecimal valorMeta, BigDecimal valorInvestido){
        this(0, idUsuario, nome, "", valorMeta, valorInvestido);
    }

    // construtor sem id
    public Meta(long idUsuario, String nome, String descricao, BigDecimal valorMeta, BigDecimal valorInvestido){
        this(0, idUsuario, nome, descricao, valorMeta, valorInvestido);
    }



    // region getters setters

    // setters
    public void setDescricao(String descricao) {
        this.descricao = descricao;
    }
    public void setId(long id) {
        this.id = id;
    }
    public void setIdUsuario(long idUsuario) {
        this.idUsuario = idUsuario;
    }
    public void setNome(String nome) {
        this.nome = nome;
    }
    public void setValorInvestido(BigDecimal valorInvestido) {
        this.valorInvestido = valorInvestido;
    }
    public void setValorMeta(BigDecimal valorMeta) {
        this.valorMeta = valorMeta;
    }


    // getters
    public String getDescricao() {
        return descricao;
    }
    public long getId() {
        return id;
    }
    public long getIdUsuario() {
        return idUsuario;
    }
    public String getNome() {
        return nome;
    }
    public BigDecimal getValorInvestido() {
        return valorInvestido;
    }
    public BigDecimal getValorMeta() {
        return valorMeta;
    }
    // endregion

}