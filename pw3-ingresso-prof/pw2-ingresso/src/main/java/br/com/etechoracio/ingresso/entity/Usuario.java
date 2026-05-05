package br.com.etechoracio.ingresso.entity;

import br.com.etechoracio.ingresso.enums.GeneroUsuarioEnum;
import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;

import java.time.LocalDate;

@Getter
@Setter
@Entity
@Table(name = "TBL_USUARIO")
public class Usuario {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "ID_USUARIO")
    private Long id;

    @Column(name = "TX_NOME")
    private String nome;

    @Column(name = "DT_NASCIMENTO")
    private LocalDate dataNascimento;

    @Enumerated(EnumType.STRING)
    @Column(name = "TP_GENERO")
    private GeneroUsuarioEnum genero;

    @Column(name = "NR_CPF")
    private String cpf;

    @Column(name = "NR_TELEFONE")
    private String telefone;

    @Column(name = "TX_CIDADE")
    private String cidade;

    @Column(name = "TX_ESTADO")
    private String estado;

    @Column(name = "TX_EMAIL")
    private String email;

    @Column(name = "TX_SENHA")
    private String senha;

}

