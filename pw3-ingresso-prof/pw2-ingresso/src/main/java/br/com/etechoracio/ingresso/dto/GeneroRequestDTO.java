package br.com.etechoracio.ingresso.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

public record GeneroRequestDTO(
        @NotBlank(message = "O código do gênero é obrigatório")
        @Size(max = 50, message = "O código deve ter no máximo 50 caracteres")
        String codigo,

        @NotBlank(message = "O label do gênero é obrigatório")
        @Size(max = 100, message = "O label deve ter no máximo 100 caracteres")
        String label
) {
}

