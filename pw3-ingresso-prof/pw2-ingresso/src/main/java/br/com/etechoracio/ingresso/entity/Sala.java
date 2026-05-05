package br.com.etechoracio.ingresso.entity;

import jakarta.persistence.*;

@Entity
@Table(name = "TBL_SALA")
public class Sala {

    @Id
    @GeneratedValue(strategy=GenerationType.IDENTITY)
    @Column(name = "ID_SALA")
    private Integer id;

    @Column(name = "TX_NOME")
    private String nome;

    @Column(name = "NR_PRECO")
    private Double preco;

}
