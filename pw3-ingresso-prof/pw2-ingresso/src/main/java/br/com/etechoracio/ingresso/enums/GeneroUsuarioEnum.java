package br.com.etechoracio.ingresso.enums;

public enum GeneroUsuarioEnum {
    FEMININO("Feminino"),
    MASCULINO("Masculino"),
    PREFIRO_NAO_INFORMAR("Prefiro não informar");

    private final String descricao;

    GeneroUsuarioEnum(String descricao) {
        this.descricao = descricao;
    }

    public String getDescricao() {
        return descricao;
    }
}

