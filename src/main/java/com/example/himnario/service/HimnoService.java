package com.example.himnario.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.example.himnario.model.Himno;
import com.example.himnario.model.TipoContenido;
import com.example.himnario.repository.HimnoRepository;

@Service
public class HimnoService {

    private final HimnoRepository himnoRepository;

    @Autowired
    public HimnoService(HimnoRepository himnoRepository) {
        this.himnoRepository = himnoRepository;
    }

    public List<Himno> obtenerHimnos() {
        return himnoRepository.findByTipoOrderByNumeroAsc(TipoContenido.HIMNO);
    }

    public List<Himno> obtenerCoros() {
        return himnoRepository.findByTipoOrderByNumeroAsc(TipoContenido.CORO);
    }
    
    // --- MÉTODO DE BÚSQUEDA AJUSTADO ---
    public List<Himno> buscar(String termino) {
        // Llama al nuevo método del repositorio
        return himnoRepository.buscarPorTermino(termino);
    }

    public List<Himno> buscarPorNumero(int numero) {
        return himnoRepository.findByNumero(numero);
    }

    public List<Himno> buscarPorTitulo(String titulo) {
        return himnoRepository.findByTituloContainingIgnoreCase(titulo);
    }

    public List<Himno> buscarPorLetra(String letra) {
        return himnoRepository.findByLetraContainingIgnoreCase(letra);
    }

    public List<Himno> buscarPorTipo(TipoContenido tipo) {
        return himnoRepository.findByTipo(tipo);
    }
}