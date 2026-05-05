package br.com.etechoracio.ingresso.entity;

import jakarta.persistence.*;

@Entity
@Table(name = "TBL_DADOS_PAGAMENTO")
@Inheritance(strategy = InheritanceType.JOINED)
public abstract class DadosPagamento {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "ID_DADOS_PAGAMENTO")
    private Integer id;

    @JoinColumn(name = "ID_PAGAMENTO")
    @OneToOne(fetch = FetchType.LAZY)
    private Pagamento pagamento;

}
