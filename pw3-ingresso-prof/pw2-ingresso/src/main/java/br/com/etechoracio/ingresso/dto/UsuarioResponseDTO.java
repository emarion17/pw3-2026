package br.com.etechoracio.ingresso.dto;

import br.com.etechoracio.ingresso.enums.GeneroUsuarioEnum;

import java.time.LocalDate;

public record UsuarioResponseDTO(
        Long id,
        String nome,
        LocalDate dataNascimento,
        GeneroUsuarioEnum genero,
        String cpf,
        String telefone,
        String cidade,
        String estado,
        String email,
        Boolean aceitoTermos
) {
}

