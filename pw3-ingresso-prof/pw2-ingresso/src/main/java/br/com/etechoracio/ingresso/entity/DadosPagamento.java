package br.com.etechoracio.ingresso.entity;

import jakarta.persistence.*;

@Entity
@Table(name = "TBL_DADOS_PAGAMENTO")
public class DadosPagamento {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "ID_DADOS_PAGAMENTO")
    private Integer id;

    @Column(name = "TX_NOME")
    private String nome;

    @Column(name = "TX_NUMERO")
    private String numero;

    @Column(name = "TX_EXPIRACAO")
    private String expiracao;

    @Column(name = "TX_CODIGO")
    private String codigo;

    @JoinColumn(name = "ID_PAGAMENTO")
    @OneToOne(fetch = FetchType.LAZY)
    private Pagamento pagamento;


}
