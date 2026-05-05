package br.com.etechoracio.ingresso.mapper;

import br.com.etechoracio.ingresso.dto.UsuarioRequestDTO;
import br.com.etechoracio.ingresso.dto.UsuarioResponseDTO;
import br.com.etechoracio.ingresso.entity.Usuario;
import org.mapstruct.Mapper;
import org.mapstruct.Mapping;
import org.mapstruct.MappingTarget;
import org.mapstruct.NullValuePropertyMappingStrategy;
import org.mapstruct.factory.Mappers;

import java.util.List;

@Mapper(
        componentModel = "spring",
        nullValuePropertyMappingStrategy = NullValuePropertyMappingStrategy.IGNORE
)
public interface UsuarioMapper {

    UsuarioMapper INSTANCE = Mappers.getMapper(UsuarioMapper.class);

    /**
     * Converte um UsuarioRequestDTO para a entidade Usuario
     * @param dto DTO com os dados do usuário
     * @return Entidade Usuario
     */
    @Mapping(target = "id", ignore = true)
    @Mapping(target = "senha", ignore = true) // A senha será tratada separadamente no service com hash
    Usuario toEntity(UsuarioRequestDTO dto);

    /**
     * Converte uma entidade Usuario para UsuarioResponseDTO
     * @param entity Entidade Usuario
     * @return DTO com os dados do usuário (sem a senha)
     */
    UsuarioResponseDTO toResponseDTO(Usuario entity);

    /**
     * Converte uma lista de entidades Usuario para uma lista de UsuarioResponseDTO
     * @param entities Lista de entidades Usuario
     * @return Lista de DTOs
     */
    List<UsuarioResponseDTO> toResponseDTOList(List<Usuario> entities);

    /**
     * Atualiza uma entidade Usuario existente com os dados do DTO
     * @param dto DTO com os novos dados
     * @param entity Entidade Usuario a ser atualizada
     */
    @Mapping(target = "id", ignore = true)
    @Mapping(target = "senha", ignore = true) // A senha será tratada separadamente no service
    void updateEntityFromDTO(UsuarioRequestDTO dto, @MappingTarget Usuario entity);
}

