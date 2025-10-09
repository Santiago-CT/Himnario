package com.example.himnario.service;

import com.example.himnario.model.Himno;
import com.example.himnario.model.TipoContenido;
import com.example.himnario.repository.HimnoRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.List;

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
}