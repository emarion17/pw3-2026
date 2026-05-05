package br.com.etechoracio.ingresso.entity;

import br.com.etechoracio.ingresso.enums.TipoFormaPagamentoEnum;
import jakarta.persistence.*;

@Entity
@Table(name = "TBL_FORMA_PAGAMENTO")
public class FormaPagamento {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "ID_FORMA_PAGAMENTO")
    private Long id;

    @Column(name = "TX_NOME")
    private String nome;

    @Column(name = "TP_TIPO")
    @Enumerated(EnumType.STRING)
    private TipoFormaPagamentoEnum tipo;

}
