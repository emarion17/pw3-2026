package br.com.etechoracio.ingresso.dto;

import br.com.etechoracio.ingresso.enums.GeneroUsuarioEnum;
import jakarta.validation.constraints.*;

import java.time.LocalDate;

public record UsuarioRequestDTO(
        @NotBlank(message = "O nome é obrigatório")
        @Size(max = 255, message = "O nome deve ter no máximo 255 caracteres")
        String nome,

        @NotNull(message = "A data de nascimento é obrigatória")
        @Past(message = "A data de nascimento deve ser uma data passada")
        LocalDate dataNascimento,

        GeneroUsuarioEnum genero,

        @NotBlank(message = "O CPF é obrigatório")
        @Pattern(regexp = "\\d{11}", message = "O CPF deve conter exatamente 11 dígitos numéricos")
        String cpf,

        @NotBlank(message = "O telefone é obrigatório")
        @Size(max = 15, message = "O telefone deve ter no máximo 15 caracteres")
        String telefone,

        @NotBlank(message = "A cidade é obrigatória")
        @Size(max = 255, message = "A cidade deve ter no máximo 255 caracteres")
        String cidade,

        @NotBlank(message = "O estado é obrigatório")
        @Pattern(regexp = "[A-Z]{2}", message = "O estado deve ser uma sigla de 2 letras maiúsculas (ex: SP, RJ)")
        String estado,

        @NotBlank(message = "O e-mail é obrigatório")
        @Email(message = "O e-mail deve ser válido")
        @Size(max = 255, message = "O e-mail deve ter no máximo 255 caracteres")
        String email,

        @NotBlank(message = "A confirmação de e-mail é obrigatória")
        @Email(message = "A confirmação de e-mail deve ser válida")
        String confirmarEmail,

        @NotBlank(message = "A senha é obrigatória")
        @Size(min = 6, max = 255, message = "A senha deve ter entre 6 e 255 caracteres")
        String senha,

        @NotBlank(message = "A confirmação de senha é obrigatória")
        String confirmarSenha,

        @NotNull(message = "É necessário aceitar os termos e condições")
        @AssertTrue(message = "Você deve aceitar os termos e condições para se cadastrar")
        Boolean aceitoTermos
) {
}

