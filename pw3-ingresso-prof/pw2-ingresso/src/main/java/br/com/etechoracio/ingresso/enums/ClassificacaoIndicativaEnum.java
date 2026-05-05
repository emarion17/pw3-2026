package br.com.etechoracio.ingresso.enums;

import lombok.AllArgsConstructor;
import lombok.Getter;

@Getter
@AllArgsConstructor
public enum ClassificacaoIndicativaEnum {
    LIVRE("Livre"),
    A10("Não recomendado para menores de 10 anos"),
    A12("Não recomendado para menores de 12 anos"),
    A14("Não recomendado para menores de 14 anos"),
    A16("Não recomendado para menores de 16 anos"),
    A18("Não recomendado para menores de 18 anos");
    
    private String label;
}
