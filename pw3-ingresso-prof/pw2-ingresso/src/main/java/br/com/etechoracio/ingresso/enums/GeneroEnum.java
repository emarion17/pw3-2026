package br.com.etechoracio.ingresso.enums;

import lombok.AllArgsConstructor;
import lombok.Getter;

@Getter
@AllArgsConstructor
public enum GeneroEnum {
    ACAO("Ação"),
    AVENTURA("Aventura"),
    COMEDIA("Comédia"),
    DRAMA("Drama"),
    FICCAO_CIENTIFICA("Ficção Científica"),
    TERROR("Terror"),
    SUSPENSE("Suspense"),
    ROMANCE("Romance"),
    FANTASIA("Fantasia"),
    GUERRA("Guerra"),
    FAROESTE("Faroeste"),
    ANIMACAO("Animação"),
    MUSICAL("Musical"),
    POLICIAL("Policial"),
    DOCUMENTARIO("Documentário");

    private String label;

}
