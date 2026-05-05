package br.com.etechoracio.ingresso.dto;

import br.com.etechoracio.ingresso.enums.ClassificacaoIndicativaEnum;
import br.com.etechoracio.ingresso.enums.GeneroEnum;
import br.com.etechoracio.ingresso.enums.SimNaoEnum;

import java.time.Duration;

public record FilmeResponseDTO(
        Long id,
        String nome,
        long duracao,
        GeneroEnum genero,
        ClassificacaoIndicativaEnum classificacao,
        Integer ano,
        String capa,
        String diretor,
        String elenco,
        String descricao,
        Double avaliacao,
        SimNaoEnum emCartaz
) {
}

