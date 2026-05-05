package br.com.etechoracio.ingresso.service;

import br.com.etechoracio.ingresso.dto.UsuarioRequestDTO;
import br.com.etechoracio.ingresso.dto.UsuarioResponseDTO;
import br.com.etechoracio.ingresso.entity.Usuario;
import br.com.etechoracio.ingresso.exception.BusinessException;
import br.com.etechoracio.ingresso.mapper.UsuarioMapper;
import br.com.etechoracio.ingresso.repository.UsuarioRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Optional;

@Service
public class UsuarioService {

    @Autowired
    private UsuarioRepository usuarioRepository;

    @Autowired
    private UsuarioMapper usuarioMapper;

    public List<UsuarioResponseDTO> findAll() {
        List<Usuario> usuarios = usuarioRepository.findAll();
        return usuarioMapper.toResponseDTOList(usuarios);
    }

    public Optional<UsuarioResponseDTO> findById(Long id) {
        return usuarioRepository.findById(id)
                .map(usuarioMapper::toResponseDTO);
    }

    public Optional<UsuarioResponseDTO> findByEmail(String email) {
        return usuarioRepository.findByEmail(email)
                .map(usuarioMapper::toResponseDTO);
    }

    public Optional<UsuarioResponseDTO> findByCpf(String cpf) {
        return usuarioRepository.findByCpf(cpf)
                .map(usuarioMapper::toResponseDTO);
    }

    @Transactional
    public UsuarioResponseDTO create(UsuarioRequestDTO dto) {
        // Validações de negócio
        validarDadosCadastro(dto);

        // Verifica se já existe um usuário com o mesmo e-mail
        if (usuarioRepository.existsByEmail(dto.email())) {
            throw new BusinessException(
                    String.format("Já existe um usuário cadastrado com o e-mail '%s'.", dto.email())
            );
        }

        // Verifica se já existe um usuário com o mesmo CPF
        if (usuarioRepository.existsByCpf(dto.cpf())) {
            throw new BusinessException(
                    String.format("Já existe um usuário cadastrado com o CPF '%s'.", dto.cpf())
            );
        }

        Usuario usuario = usuarioMapper.toEntity(dto);
        
        // TODO: Implementar hash da senha (BCrypt ou similar)
        // Por enquanto, armazena a senha como está (APENAS PARA DESENVOLVIMENTO)
        usuario.setSenha(dto.senha());

        Usuario usuarioSalvo = usuarioRepository.save(usuario);
        return usuarioMapper.toResponseDTO(usuarioSalvo);
    }

    @Transactional
    public Optional<UsuarioResponseDTO> update(Long id, UsuarioRequestDTO dto) {
        return usuarioRepository.findById(id)
                .map(e -> {
                    // Validações de negócio
                    validarDadosCadastro(dto);

                    // Verifica se existe outro usuário com o mesmo e-mail (excluindo o atual)
                    if (usuarioRepository.existsByEmailAndIdNot(dto.email(), id)) {
                        throw new BusinessException(
                                String.format("Já existe outro usuário cadastrado com o e-mail '%s'.", dto.email())
                        );
                    }

                    // Verifica se existe outro usuário com o mesmo CPF (excluindo o atual)
                    if (usuarioRepository.existsByCpfAndIdNot(dto.cpf(), id)) {
                        throw new BusinessException(
                                String.format("Já existe outro usuário cadastrado com o CPF '%s'.", dto.cpf())
                        );
                    }

                    usuarioMapper.updateEntityFromDTO(dto, e);
                    
                    // Se a senha foi alterada, atualiza
                    if (dto.senha() != null && !dto.senha().isBlank()) {
                        // TODO: Implementar hash da senha
                        e.setSenha(dto.senha());
                    }

                    Usuario usuarioAtualizado = usuarioRepository.save(e);
                    return usuarioMapper.toResponseDTO(usuarioAtualizado);
                });
    }

    @Transactional
    public boolean delete(Long id) {
        if (!usuarioRepository.existsById(id)) {
            return false;
        }

        // Aqui você pode adicionar validações, como verificar se o usuário possui pedidos
        // Exemplo:
        // long totalPedidos = pedidoRepository.countByUsuarioId(id);
        // if (totalPedidos > 0) {
        //     throw new BusinessException("Não é possível excluir o usuário. Existem pedidos associados.");
        // }

        usuarioRepository.deleteById(id);
        return true;
    }

    /**
     * Valida os dados do cadastro do usuário
     * @param dto DTO com os dados a serem validados
     * @throws BusinessException se alguma validação falhar
     */
    private void validarDadosCadastro(UsuarioRequestDTO dto) {
        // Valida se o e-mail e a confirmação são iguais
        if (!dto.email().equals(dto.confirmarEmail())) {
            throw new BusinessException("O e-mail e a confirmação de e-mail não conferem.");
        }

        // Valida se a senha e a confirmação são iguais
        if (!dto.senha().equals(dto.confirmarSenha())) {
            throw new BusinessException("A senha e a confirmação de senha não conferem.");
        }

        // Valida se os termos foram aceitos
        if (dto.aceitoTermos() == null || !dto.aceitoTermos()) {
            throw new BusinessException("É necessário aceitar os termos e condições para se cadastrar.");
        }
    }
}

