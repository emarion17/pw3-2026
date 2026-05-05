package br.com.etechoracio.ingresso.service;

import br.com.etechoracio.ingresso.dto.GeneroResponseDTO;
import br.com.etechoracio.ingresso.enums.GeneroEnum;
import br.com.etechoracio.ingresso.mapper.GeneroMapper;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.Arrays;
import java.util.List;

@Service
public class GeneroService {

    @Autowired
    private GeneroMapper generoMapper;

    public List<GeneroResponseDTO> findAll() {
        List<GeneroEnum> generos = Arrays.asList(GeneroEnum.values());
        return generoMapper.toResponseDTOList(generos);
    }

}

