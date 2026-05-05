package br.com.etechoracio.ingresso.dto;

import br.com.etechoracio.ingresso.enums.ClassificacaoIndicativaEnum;
import br.com.etechoracio.ingresso.enums.GeneroEnum;
import br.com.etechoracio.ingresso.enums.SimNaoEnum;
import jakarta.validation.constraints.*;

import java.time.Duration;

public record FilmeRequestDTO(
        @NotBlank(message = "O nome do filme é obrigatório")
        @Size(max = 255, message = "O nome deve ter no máximo 255 caracteres")
        String nome,

        @NotNull(message = "A duração do filme é obrigatória")
        Duration duracao,

        @NotNull(message = "O gênero do filme é obrigatório")
        GeneroEnum genero,

        @NotNull(message = "A classificação indicativa é obrigatória")
        ClassificacaoIndicativaEnum classificacao,

        @NotNull(message = "O ano de lançamento é obrigatório")
        @Min(value = 1888, message = "O ano deve ser maior ou igual a 1888")
        @Max(value = 2100, message = "O ano deve ser menor ou igual a 2100")
        Integer ano,

        String capa,

        @NotBlank(message = "O diretor do filme é obrigatório")
        @Size(max = 255, message = "O nome do diretor deve ter no máximo 255 caracteres")
        String diretor,

        String elenco,

        String descricao,

        @DecimalMin(value = "0.0", message = "A avaliação deve ser no mínimo 0.0")
        @DecimalMax(value = "10.0", message = "A avaliação deve ser no máximo 10.0")
        Double avaliacao,

        SimNaoEnum emCartaz
) {
}

