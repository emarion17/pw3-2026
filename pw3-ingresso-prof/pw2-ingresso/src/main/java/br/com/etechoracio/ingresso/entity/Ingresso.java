package br.com.etechoracio.ingresso.entity;

import br.com.etechoracio.ingresso.enums.TipoIngressoEnum;
import jakarta.persistence.*;

@Entity
@Table(name = "TBL_INGRESSO")
public class Ingresso {

    @Id
    @GeneratedValue(strategy= GenerationType.IDENTITY)
    @Column(name = "ID_INGRESSO")
    private Integer id;

    @Enumerated(EnumType.STRING)
    @Column(name = "TP_INGRESSO")
    private TipoIngressoEnum tipo;

    @Column(name = "NR_PRECO")
    private Double preco;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "ID_SESSAO")
    private Sessao sessao;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "ID_ASSENTO")
    private Assento assento;

}
