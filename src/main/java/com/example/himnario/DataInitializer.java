package com.example.himnario;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

import com.example.himnario.repository.HimnoRepository;

@Component
public class DataInitializer implements CommandLineRunner {

    @Autowired
    private HimnoRepository himnoRepository;

    @Override
    public void run(String... args) throws Exception {
        
    }
}