package com.example.himnario.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.example.himnario.model.Himno;
import com.example.himnario.model.TipoContenido;

public interface HimnoRepository extends JpaRepository<Himno, Long> {

    List<Himno> findByTipoOrderByNumeroAsc(TipoContenido tipo);
}