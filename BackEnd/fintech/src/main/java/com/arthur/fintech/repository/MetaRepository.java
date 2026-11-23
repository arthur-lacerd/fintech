package com.arthur.fintech.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.arthur.fintech.model.Meta;

public interface MetaRepository extends JpaRepository<Meta, Long> {
    
}

