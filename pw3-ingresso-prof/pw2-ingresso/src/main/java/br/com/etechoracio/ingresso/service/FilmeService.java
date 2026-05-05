package br.com.etechoracio.ingresso.service;

import br.com.etechoracio.ingresso.dto.FilmeRequestDTO;
import br.com.etechoracio.ingresso.dto.FilmeResponseDTO;
import br.com.etechoracio.ingresso.entity.Filme;
import br.com.etechoracio.ingresso.exception.BusinessException;
import br.com.etechoracio.ingresso.mapper.FilmeMapper;
import br.com.etechoracio.ingresso.repository.FilmeRepository;
import br.com.etechoracio.ingresso.repository.SessaoRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Optional;

@Service
public class FilmeService {

    @Autowired
    private FilmeRepository filmeRepository;

    @Autowired
    private SessaoRepository sessaoRepository;

    @Autowired
    private FilmeMapper filmeMapper;


    public List<FilmeResponseDTO> findEmCartaz() {
        List<Filme> filmes = filmeRepository.findEmCartaz();
        return filmeMapper.toResponseDTOList(filmes);
    }

    public List<FilmeResponseDTO> findAll() {
        List<Filme> filmes = filmeRepository.findAll();
        return filmeMapper.toResponseDTOList(filmes);
    }

    public Optional<FilmeResponseDTO> findById(Long id) {
        return filmeRepository.findById(id)
                .map(filmeMapper::toResponseDTO);
    }

    @Transactional
    public FilmeResponseDTO create(FilmeRequestDTO dto) {
        // Verifica se já existe um filme com o mesmo nome
        if (filmeRepository.existsByNome(dto.nome())) {
            throw new BusinessException(
                    String.format("Já existe um filme cadastrado com o título '%s'.", dto.nome())
            );
        }

        Filme filme = filmeMapper.toEntity(dto);
        Filme filmeSalvo = filmeRepository.save(filme);
        return filmeMapper.toResponseDTO(filmeSalvo);
    }

    @Transactional
    public Optional<FilmeResponseDTO> update(Long id, FilmeRequestDTO dto) {
        return filmeRepository.findById(id)
                .map(e -> {
                    // Verifica se existe outro filme com o mesmo nome (excluindo o atual)
                    if (filmeRepository.existsByNomeAndIdNot(dto.nome(), id)) {
                        throw new BusinessException(
                                String.format("Já existe outro filme cadastrado com o título '%s'.", dto.nome())
                        );
                    }

                    filmeMapper.updateEntityFromDTO(dto, e);
                    Filme filmeAtualizado = filmeRepository.save(e);
                    return filmeMapper.toResponseDTO(filmeAtualizado);
                });
    }

    @Transactional
    public boolean delete(Long id) {
        if (!filmeRepository.existsById(id)) {
            return false;
        }

        // Verifica se o filme possui sessões associadas
        long totalSessoes = sessaoRepository.countByFilmeId(id);
        if (totalSessoes > 0) {
            throw new BusinessException(
                    String.format("Não é possível excluir o filme. Existem %d sessão(ões) associada(s) a ele.", 
                            totalSessoes)
            );
        }
        filmeRepository.deleteById(id);
        return true;
    }

}
