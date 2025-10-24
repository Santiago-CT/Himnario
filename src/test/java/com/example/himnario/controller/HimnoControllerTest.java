package com.example.himnario;

import static org.mockito.ArgumentMatchers.anyInt;
import static org.mockito.ArgumentMatchers.anyString;
import static org.mockito.Mockito.when;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

import java.util.Collections;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.WebMvcTest;
import org.springframework.boot.test.mock.mockito.MockBean;
import org.springframework.test.web.servlet.MockMvc;

import com.example.himnario.controller.HimnoController;
import com.example.himnario.model.TipoContenido;
import com.example.himnario.service.HimnoService;

@WebMvcTest(HimnoController.class)
public class HimnoControllerTest {

    @Autowired
    private MockMvc mockMvc;

    @MockBean
    private HimnoService himnoService;

    @Test
    public void testBuscarPorNumero() throws Exception {
        when(himnoService.buscarPorNumero(anyInt())).thenReturn(Collections.emptyList());

        mockMvc.perform(get("/api/contenido/buscar/numero").param("numero", "1"))
                .andExpect(status().isOk());
    }

    @Test
    public void testBuscarPorTitulo() throws Exception {
        when(himnoService.buscarPorTitulo(anyString())).thenReturn(Collections.emptyList());

        mockMvc.perform(get("/api/contenido/buscar/titulo").param("titulo", "test"))
                .andExpect(status().isOk());
    }

    @Test
    public void testBuscarPorLetra() throws Exception {
        when(himnoService.buscarPorLetra(anyString())).thenReturn(Collections.emptyList());

        mockMvc.perform(get("/api/contenido/buscar/letra").param("letra", "test"))
                .andExpect(status().isOk());
    }

    @Test
    public void testBuscarPorTipo() throws Exception {
        when(himnoService.buscarPorTipo(TipoContenido.HIMNO)).thenReturn(Collections.emptyList());

        mockMvc.perform(get("/api/contenido/buscar/tipo").param("tipo", "HIMNO"))
                .andExpect(status().isOk());
    }
}