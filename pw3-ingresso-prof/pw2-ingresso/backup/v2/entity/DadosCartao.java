package br.com.etechoracio.ingresso.entity;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.Table;

@Entity
@Table(name = "TBL_DADOS_CARTAO")
public class DadosCartao extends DadosPagamento {

    @Column(name = "TX_NOME")
    private String nome;

    @Column(name = "TX_NUMERO")
    private String numero;

    @Column(name = "TX_EXPIRACAO")
    private String expiracao;

    @Column(name = "TX_CODIGO")
    private String codigo;

}
