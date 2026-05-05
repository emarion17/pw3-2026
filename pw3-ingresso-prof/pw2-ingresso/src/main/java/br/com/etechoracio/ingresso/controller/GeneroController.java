package br.com.etechoracio.ingresso.controller;

import br.com.etechoracio.ingresso.dto.GeneroResponseDTO;
import br.com.etechoracio.ingresso.service.GeneroService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/generos")
public class GeneroController {

    @Autowired
    private GeneroService generoService;

    @GetMapping
    public ResponseEntity<List<GeneroResponseDTO>> findAll() {
        List<GeneroResponseDTO> generos = generoService.findAll();
        return ResponseEntity.ok(generos);
    }

}

