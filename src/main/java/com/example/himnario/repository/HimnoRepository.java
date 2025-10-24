package com.example.himnario.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import com.example.himnario.model.Himno;
import com.example.himnario.model.TipoContenido;

public interface HimnoRepository extends JpaRepository<Himno, Long> {

    List<Himno> findByNumero(int numero);

    List<Himno> findByTituloContainingIgnoreCase(String titulo);

    List<Himno> findByLetraContainingIgnoreCase(String letra);

    List<Himno> findByTipo(TipoContenido tipo);

    List<Himno> findByTipoOrderByNumeroAsc(TipoContenido tipo);

    // --- MÉTODO DE BÚSQUEDA CORREGIDO Y MEJORADO ---
    @Query("SELECT h FROM Himno h WHERE LOWER(h.titulo) LIKE LOWER(CONCAT('%', :termino, '%')) OR LOWER(h.letra) LIKE LOWER(CONCAT('%', :termino, '%')) ORDER BY h.tipo ASC, h.numero ASC")
    List<Himno> buscarPorTermino(@Param("termino") String termino);
}