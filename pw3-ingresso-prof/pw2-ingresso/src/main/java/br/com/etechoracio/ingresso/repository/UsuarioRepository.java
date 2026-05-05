package br.com.etechoracio.ingresso.repository;

import br.com.etechoracio.ingresso.entity.Usuario;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface UsuarioRepository extends JpaRepository<Usuario, Long> {

    /**
     * Busca um usuário pelo e-mail
     * @param email E-mail do usuário
     * @return Optional contendo o usuário se encontrado
     */
    Optional<Usuario> findByEmail(String email);

    /**
     * Busca um usuário pelo CPF
     * @param cpf CPF do usuário
     * @return Optional contendo o usuário se encontrado
     */
    Optional<Usuario> findByCpf(String cpf);

    /**
     * Verifica se existe um usuário com o e-mail especificado
     * @param email E-mail do usuário
     * @return true se existir
     */
    boolean existsByEmail(String email);

    /**
     * Verifica se existe um usuário com o CPF especificado
     * @param cpf CPF do usuário
     * @return true se existir
     */
    boolean existsByCpf(String cpf);

    /**
     * Verifica se existe um usuário com o e-mail especificado, excluindo um ID específico
     * @param email E-mail do usuário
     * @param id ID do usuário a ser excluído da busca
     * @return true se existir outro usuário com o mesmo e-mail
     */
    boolean existsByEmailAndIdNot(String email, Long id);

    /**
     * Verifica se existe um usuário com o CPF especificado, excluindo um ID específico
     * @param cpf CPF do usuário
     * @param id ID do usuário a ser excluído da busca
     * @return true se existir outro usuário com o mesmo CPF
     */
    boolean existsByCpfAndIdNot(String cpf, Long id);
}

