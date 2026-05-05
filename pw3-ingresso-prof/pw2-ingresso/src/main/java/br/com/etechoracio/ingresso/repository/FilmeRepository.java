package br.com.etechoracio.ingresso.repository;

import br.com.etechoracio.ingresso.entity.Filme;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

import java.util.List;
import java.util.Optional;

public interface FilmeRepository extends JpaRepository<Filme, Long> {

    /**
     * Busca um filme pelo nome (título)
     * @param nome Nome do filme
     * @return Optional contendo o filme se encontrado
     */
    Optional<Filme> findByNome(String nome);

    /**
     * Verifica se existe um filme com o nome especificado, excluindo um ID específico
     * @param nome Nome do filme
     * @param id ID do filme a ser excluído da busca
     * @return true se existir outro filme com o mesmo nome
     */
    boolean existsByNomeAndIdNot(String nome, Long id);

    /**
     * Verifica se existe um filme com o nome especificado
     * @param nome Nome do filme
     * @return true se existir
     */
    boolean existsByNome(String nome);

    @Query("Select f from Filme f where f.emCartaz = br.com.etechoracio.ingresso.enums.SimNaoEnum.S")
    List<Filme> findEmCartaz();

}
