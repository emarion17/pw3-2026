package br.com.etechoracio.ingresso.entity;

import br.com.etechoracio.ingresso.enums.StatusPagamentoEnum;
import jakarta.persistence.*;

@Entity
@Table(name = "TBL_PAGAMENTO")
public class Pagamento {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "ID_PAGAMENTO")
    private Integer id;

    @Column(name = "NR_VALOR")
    private Double valor;

    @Column(name = "TP_STATUS")
    @Enumerated(EnumType.STRING)
    private StatusPagamentoEnum status;

    @JoinColumn(name = "ID_PEDIDO")
    @ManyToOne(fetch = FetchType.LAZY)
    private Pedido pedido;

    @JoinColumn(name = "ID_FORMA_PAGAMENTO")
    @ManyToOne(fetch = FetchType.LAZY)
    private FormaPagamento formaPagamento;

}
