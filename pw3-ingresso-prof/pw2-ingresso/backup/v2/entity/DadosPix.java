package br.com.etechoracio.ingresso.entity;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.Table;

@Entity
@Table(name = "TBL_DADOS_PIX")
public class DadosPix extends DadosPagamento {

    @Column(name = "TX_CHAVE")
    private String chave;

}
