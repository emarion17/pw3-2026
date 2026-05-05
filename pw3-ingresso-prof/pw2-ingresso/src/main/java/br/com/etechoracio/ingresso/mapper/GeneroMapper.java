package br.com.etechoracio.ingresso.mapper;

import br.com.etechoracio.ingresso.dto.GeneroResponseDTO;
import br.com.etechoracio.ingresso.enums.GeneroEnum;
import org.mapstruct.Mapper;
import org.mapstruct.factory.Mappers;

import java.util.List;

@Mapper(componentModel = "spring")
public interface GeneroMapper {

    GeneroMapper INSTANCE = Mappers.getMapper(GeneroMapper.class);

    default GeneroResponseDTO toResponseDTO(GeneroEnum genero) {
        if (genero == null) {
            return null;
        }
        return new GeneroResponseDTO(genero.name(), genero.getLabel());
    }

    default List<GeneroResponseDTO> toResponseDTOList(List<GeneroEnum> generos) {
        if (generos == null) {
            return null;
        }
        return generos.stream()
                .map(this::toResponseDTO)
                .toList();
    }

}

