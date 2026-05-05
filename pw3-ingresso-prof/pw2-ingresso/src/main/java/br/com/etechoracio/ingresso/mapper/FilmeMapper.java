package br.com.etechoracio.ingresso.mapper;

import br.com.etechoracio.ingresso.dto.FilmeRequestDTO;
import br.com.etechoracio.ingresso.dto.FilmeResponseDTO;
import br.com.etechoracio.ingresso.entity.Filme;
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
public interface FilmeMapper {

    FilmeMapper INSTANCE = Mappers.getMapper(FilmeMapper.class);

    /**
     * Converte um FilmeRequestDTO para a entidade Filme
     * @param dto DTO com os dados do filme
     * @return Entidade Filme
     */
    @Mapping(target = "id", ignore = true)
    Filme toEntity(FilmeRequestDTO dto);

    /**
     * Converte uma entidade Filme para FilmeResponseDTO
     * @param entity Entidade Filme
     * @return DTO com os dados do filme
     */
    FilmeResponseDTO toResponseDTO(Filme entity);

    /**
     * Converte uma lista de entidades Filme para uma lista de FilmeResponseDTO
     * @param entities Lista de entidades Filme
     * @return Lista de DTOs
     */
    List<FilmeResponseDTO> toResponseDTOList(List<Filme> entities);

    /**
     * Atualiza uma entidade Filme existente com os dados do DTO
     * @param dto DTO com os novos dados
     * @param entity Entidade Filme a ser atualizada
     */
    @Mapping(target = "id", ignore = true)
    void updateEntityFromDTO(FilmeRequestDTO dto, @MappingTarget Filme entity);
}

