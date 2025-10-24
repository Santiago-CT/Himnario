package com.example.himnario.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.example.himnario.model.Himno;
import com.example.himnario.service.HimnoService;

@RestController
@RequestMapping("/api/contenido")
public class HimnoController {

    private final HimnoService himnoService;

    @Autowired
    public HimnoController(HimnoService himnoService) {
        this.himnoService = himnoService;
    }

    @GetMapping("/himnos")
    public List<Himno> getHimnos() {
        return himnoService.obtenerHimnos();
    }

    @GetMapping("/coros")
    public List<Himno> getCoros() {
        return himnoService.obtenerCoros();
    }

    @GetMapping("/buscar")
    public List<Himno> buscarContenido(@RequestParam String termino) {
        return himnoService.buscar(termino);
    }

    @GetMapping("/buscar/numero")
    public List<Himno> buscarPorNumero(@RequestParam int numero) {
        return himnoService.buscarPorNumero(numero);
    }

    @GetMapping("/buscar/titulo")
    public List<Himno> buscarPorTitulo(@RequestParam String titulo) {
        return himnoService.buscarPorTitulo(titulo);
    }

    @GetMapping("/buscar/letra")
    public List<Himno> buscarPorLetra(@RequestParam String letra) {
        return himnoService.buscarPorLetra(letra);
    }

    @GetMapping("/buscar/tipo")
    public List<Himno> buscarPorTipo(@RequestParam com.example.himnario.model.TipoContenido tipo) {
        return himnoService.buscarPorTipo(tipo);
    }
}