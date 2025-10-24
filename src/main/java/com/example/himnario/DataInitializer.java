package com.example.himnario;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

import com.example.himnario.model.Himno;
import com.example.himnario.model.TipoContenido;
import com.example.himnario.repository.HimnoRepository;

@Component
public class DataInitializer implements CommandLineRunner {

    @Autowired
    private HimnoRepository himnoRepository;

    @Override
    public void run(String... args) throws Exception {
        Himno himno1 = new Himno();
        himno1.setNumero(1);
        himno1.setTitulo("Cuan Grande Es Él");
        himno1.setLetra("Señor mi Dios, al contemplar los cielos...");
        himno1.setTipo(TipoContenido.HIMNO);
        himno1.setAutor("Carl Boberg");
        himnoRepository.save(himno1);

        Himno himno2 = new Himno();
        himno2.setNumero(2);
        himno2.setTitulo("Sublime Gracia");
        himno2.setLetra("Sublime gracia del Señor...");
        himno2.setTipo(TipoContenido.HIMNO);
        himno2.setAutor("John Newton");
        himnoRepository.save(himno2);

        Himno coro1 = new Himno();
        coro1.setNumero(101);
        coro1.setTitulo("Dios está aquí");
        coro1.setLetra("Dios está aquí, tan cierto como el aire que respiro...");
        coro1.setTipo(TipoContenido.CORO);
        himnoRepository.save(coro1);
    }
}