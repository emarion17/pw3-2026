package br.com.etechoracio.ingresso.entity;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.Table;

import java.time.LocalDate;

@Entity
@Table(name = "TBL_DADOS_BOLETO")
public class DadosBoleto extends DadosPagamento {

    @Column(name = "TX_LINHA_DIGITAVEL")
    private String linhaDigitavel;

    @Column(name = "TX_CODIGO_BARRAS")
    private String codigoBarras;

    @Column(name = "DT_VENCIMENTO")
    private LocalDate vencimento;

}
