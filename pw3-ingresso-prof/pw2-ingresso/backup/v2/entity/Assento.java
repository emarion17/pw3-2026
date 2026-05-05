package br.com.etechoracio.ingresso.entity;

import jakarta.persistence.*;

@Entity
@Table(name = "TBL_ASSENTO")
public class Assento {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "ID_ASSENTO")
    private Integer id;

    @Column(name = "TX_FILEIRA")
    private String fileira;

    @Column(name = "NR_POSICAO")
    private Integer posicao;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "ID_SALA")
    private Sala sala;

}
