package com.arthur.fintech.model;

import com.arthur.fintech.converter.BooleanSNConverter;

// region imports
import jakarta.persistence.Column;
import jakarta.persistence.Convert;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;
import jakarta.validation.constraints.NotNull;

// endregion
@Entity 
@Table (name="T_FIT_CATEGORIA")
public class Categoria {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "ID_CATEGORIA")
    private Long id;

    @NotNull
    @Column(name = "ID_USUARIO", nullable = false)
    private Long idUsuario;

    @NotBlank
    @Size(max = 100)
    @Column(name = "NM_CATEGORIA", nullable = false, length = 100)
    private String nome;

    @Convert(converter = BooleanSNConverter.class)
    @Column(name = "VL_ESSENCIAL", nullable = false, length = 1)
    private boolean essencial = false;
    // construtor vazio
    public Categoria(){}

    // construtor completo
    public Categoria(long id, long idUsuario, String nome, boolean essencial){
        this.id = id;
        this.idUsuario = idUsuario;
        this.nome = nome;
        this.essencial = essencial;
    }
    // contrutor sem id
    public Categoria(long idUsuario, String nome, boolean essencial){
        this(0, idUsuario ,nome, essencial);
    }


    // region getters setters
    // setters
    public void setEssencial(boolean essencial) {
        this.essencial = essencial;
    }
    public void setId(long id) {
        this.id = id;
    }
    public void setNome(String nome) {
        this.nome = nome;
    }
    public void setIdUsuario(long idUsuario) {
        this.idUsuario = idUsuario;
    }

    // getters
    public long getId() {
        return id;
    }
    public String getNome() {
        return nome;
    }
    public boolean isEssencial() {
        return essencial;
    }
    public long getIdUsuario() {
        return idUsuario;
    }
    // endregion

    
}
