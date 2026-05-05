package br.com.etechoracio.ingresso.controller;

import br.com.etechoracio.ingresso.dto.FilmeRequestDTO;
import br.com.etechoracio.ingresso.dto.FilmeResponseDTO;
import br.com.etechoracio.ingresso.exception.BusinessException;
import br.com.etechoracio.ingresso.service.FilmeService;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/filmes")
@CrossOrigin("*")
public class FilmeController {

    @Autowired
    private FilmeService filmeService;

    @GetMapping
    public ResponseEntity<List<FilmeResponseDTO>> findAll() {
        List<FilmeResponseDTO> filmes = filmeService.findAll();
        return ResponseEntity.ok(filmes);
    }

    @GetMapping("/em-cartaz")
    public ResponseEntity<List<FilmeResponseDTO>> findEmCartaz() {
        List<FilmeResponseDTO> filmes = filmeService.findEmCartaz();
        return ResponseEntity.ok(filmes);
    }







    @GetMapping("/{id}")
    public ResponseEntity<FilmeResponseDTO> findById(@PathVariable Long id) {
        return filmeService.findById(id).map(ResponseEntity::ok)
                .orElseGet(() -> ResponseEntity.notFound().build());
    }

    @PostMapping
    public ResponseEntity<FilmeResponseDTO> create(@Valid @RequestBody FilmeRequestDTO dto) {
        FilmeResponseDTO filmeCriado = filmeService.create(dto);
        return ResponseEntity.status(HttpStatus.CREATED).body(filmeCriado);
    }

    @PutMapping("/{id}")
    public ResponseEntity<FilmeResponseDTO> update(@PathVariable Long id,
                                                   @Valid @RequestBody FilmeRequestDTO dto) {
        return filmeService.update(id, dto).map(ResponseEntity::ok)
                .orElseGet(() -> ResponseEntity.notFound().build());
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        if (filmeService.delete(id)) {
            return ResponseEntity.noContent().build();
        }
        return ResponseEntity.notFound().build();
    }

    @ExceptionHandler(BusinessException.class)
    public ResponseEntity<ErrorResponse> handleBusinessException(BusinessException e) {
        return ResponseEntity.status(HttpStatus.CONFLICT)
                .body(new ErrorResponse(e.getMessage()));
    }

    private record ErrorResponse(String message) { }

}

