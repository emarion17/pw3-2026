# API de Filmes - Exemplos de Uso

Este documento contém exemplos de uso dos endpoints da API REST de Filmes.

## Base URL
```
http://localhost:8080/api/filmes
```

## Endpoints

### 1. Listar todos os filmes
**GET** `/api/filmes`

**Resposta de sucesso (200 OK):**
```json
[
  {
    "id": 1,
    "nome": "Matrix",
    "duracao": "PT2H16M",
    "genero": "FICCAO_CIENTIFICA",
    "classificacao": "A16",
    "ano": 1999,
    "capa": "https://exemplo.com/matrix.jpg",
    "diretor": "Lana Wachowski, Lilly Wachowski",
    "elenco": "Keanu Reeves, Laurence Fishburne, Carrie-Anne Moss",
    "descricao": "Um hacker descobre a verdadeira natureza da realidade",
    "avaliacao": 8.7
  }
]
```

---

### 2. Buscar filme por ID
**GET** `/api/filmes/{id}`

**Parâmetros:**
- `id` (path) - ID do filme

**Resposta de sucesso (200 OK):**
```json
{
  "id": 1,
  "nome": "Matrix",
  "duracao": "PT2H16M",
  "genero": "FICCAO_CIENTIFICA",
  "classificacao": "A16",
  "ano": 1999,
  "capa": "https://exemplo.com/matrix.jpg",
  "diretor": "Lana Wachowski, Lilly Wachowski",
  "elenco": "Keanu Reeves, Laurence Fishburne, Carrie-Anne Moss",
  "descricao": "Um hacker descobre a verdadeira natureza da realidade",
  "avaliacao": 8.7
}
```

**Resposta de erro (404 Not Found):**
```
Filme não encontrado
```

---

### 3. Criar novo filme
**POST** `/api/filmes`

**Corpo da requisição:**
```json
{
  "nome": "Inception",
  "duracao": "PT2H28M",
  "genero": "FICCAO_CIENTIFICA",
  "classificacao": "A13",
  "ano": 2010,
  "capa": "https://exemplo.com/inception.jpg",
  "diretor": "Christopher Nolan",
  "elenco": "Leonardo DiCaprio, Joseph Gordon-Levitt, Elliot Page",
  "descricao": "Um ladrão que rouba segredos corporativos através da tecnologia de compartilhamento de sonhos",
  "avaliacao": 8.8
}
```

**Resposta de sucesso (201 Created):**
```json
{
  "id": 2,
  "nome": "Inception",
  "duracao": "PT2H28M",
  "genero": "FICCAO_CIENTIFICA",
  "classificacao": "A13",
  "ano": 2010,
  "capa": "https://exemplo.com/inception.jpg",
  "diretor": "Christopher Nolan",
  "elenco": "Leonardo DiCaprio, Joseph Gordon-Levitt, Elliot Page",
  "descricao": "Um ladrão que rouba segredos corporativos através da tecnologia de compartilhamento de sonhos",
  "avaliacao": 8.8
}
```

**Resposta de erro (409 Conflict):**
```json
{
  "message": "Já existe um filme cadastrado com o título 'Inception'."
}
```

**Validações:**
- `nome`: Obrigatório, máximo 255 caracteres
- `duracao`: Obrigatório (formato ISO 8601 Duration, ex: PT2H30M para 2h 30min)
- `genero`: Obrigatório (valores válidos: ACAO, AVENTURA, COMEDIA, DRAMA, FICCAO_CIENTIFICA, TERROR, SUSPENSE, ROMANCE, FANTASIA, GUERRA, FAROESTE, ANIMACAO, MUSICAL, POLICIAL, DOCUMENTARIO)
- `classificacao`: Obrigatório (valores válidos: LIVRE, A10, A12, A13, A16, A18)
- `ano`: Obrigatório, entre 1888 e 2100
- `diretor`: Obrigatório, máximo 255 caracteres
- `avaliacao`: Opcional, entre 0.0 e 10.0
- `capa`, `elenco`, `descricao`: Opcional

---

### 4. Atualizar filme
**PUT** `/api/filmes/{id}`

**Parâmetros:**
- `id` (path) - ID do filme a ser atualizado

**Corpo da requisição:**
```json
{
  "nome": "Inception (A Origem)",
  "duracao": "PT2H28M",
  "genero": "FICCAO_CIENTIFICA",
  "classificacao": "A13",
  "ano": 2010,
  "capa": "https://exemplo.com/inception-br.jpg",
  "diretor": "Christopher Nolan",
  "elenco": "Leonardo DiCaprio, Joseph Gordon-Levitt, Elliot Page",
  "descricao": "Um ladrão que rouba segredos através da tecnologia de sonhos recebe a chance de ter seu passado criminal apagado",
  "avaliacao": 9.0
}
```

**Resposta de sucesso (200 OK):**
```json
{
  "id": 2,
  "nome": "Inception (A Origem)",
  "duracao": "PT2H28M",
  "genero": "FICCAO_CIENTIFICA",
  "classificacao": "A13",
  "ano": 2010,
  "capa": "https://exemplo.com/inception-br.jpg",
  "diretor": "Christopher Nolan",
  "elenco": "Leonardo DiCaprio, Joseph Gordon-Levitt, Elliot Page",
  "descricao": "Um ladrão que rouba segredos através da tecnologia de sonhos recebe a chance de ter seu passado criminal apagado",
  "avaliacao": 9.0
}
```

**Resposta de erro (404 Not Found):**
```
Filme não encontrado
```

**Resposta de erro (409 Conflict):**
```json
{
  "message": "Já existe outro filme cadastrado com o título 'Matrix'."
}
```

---

### 5. Deletar filme
**DELETE** `/api/filmes/{id}`

**Parâmetros:**
- `id` (path) - ID do filme a ser deletado

**Resposta de sucesso (204 No Content):**
```
(sem corpo de resposta)
```

**Resposta de erro (404 Not Found):**
```
Filme não encontrado
```

**Resposta de erro (409 Conflict):**
```json
{
  "message": "Não é possível excluir o filme. Existem 3 sessão(ões) associada(s) a ele."
}
```

**Regra de Negócio:**
- Um filme não pode ser excluído se existirem sessões associadas a ele
- Neste caso, a API retorna status HTTP 409 (Conflict) com uma mensagem informando quantas sessões estão vinculadas ao filme

---

## Regras de Negócio

### 1. Unicidade de Título
Não é permitido cadastrar ou atualizar filmes com títulos duplicados. Cada filme deve ter um título único no sistema.

**Comportamento na Criação (POST):**
- Ao tentar criar um filme com um título que já existe, a API retorna:
  - Status HTTP: `409 Conflict`
  - Mensagem: `"Já existe um filme cadastrado com o título 'Nome do Filme'."`

**Comportamento na Atualização (PUT):**
- Ao tentar atualizar um filme com um título que já existe em outro filme, a API retorna:
  - Status HTTP: `409 Conflict`
  - Mensagem: `"Já existe outro filme cadastrado com o título 'Nome do Filme'."`
- É permitido atualizar um filme mantendo o mesmo título que ele já possui

**Exemplo de fluxo:**
```
1. Criar filme "Matrix" (ID: 1) → ✅ SUCESSO
2. Criar outro filme "Matrix" → ❌ ERRO 409 Conflict
3. Criar filme "Inception" (ID: 2) → ✅ SUCESSO
4. Atualizar filme ID 2 para "Matrix" → ❌ ERRO 409 Conflict
5. Atualizar filme ID 2 para "Inception" (mesmo título) → ✅ SUCESSO
6. Atualizar filme ID 2 para "The Dark Knight" → ✅ SUCESSO
```

---

### 2. Exclusão de Filmes
Um filme **não pode ser excluído** se existirem sessões associadas a ele no sistema. Esta regra garante a integridade referencial e evita problemas com:
- Ingressos vendidos para sessões existentes
- Histórico de sessões realizadas
- Relatórios e análises de dados

**Comportamento:**
1. Ao tentar excluir um filme com sessões associadas, a API retorna:
   - Status HTTP: `409 Conflict`
   - Mensagem: `"Não é possível excluir o filme. Existem N sessão(ões) associada(s) a ele."`
   
2. Para excluir um filme, é necessário primeiro:
   - Remover ou reassociar todas as sessões vinculadas ao filme
   - Ou implementar uma lógica de exclusão em cascata (se desejado)

**Exemplo de fluxo:**
```
1. Criar filme "Matrix" (ID: 1)
2. Criar sessão para o filme "Matrix"
3. Tentar deletar filme "Matrix" → ❌ ERRO 409 Conflict
4. Deletar a sessão do filme "Matrix"
5. Deletar filme "Matrix" → ✅ SUCESSO 204 No Content
```

---

## Exemplos de Duração (Duration)

O campo `duracao` usa o formato ISO 8601 Duration. Aqui estão alguns exemplos:

- `PT1H30M` = 1 hora e 30 minutos
- `PT2H` = 2 horas
- `PT45M` = 45 minutos
- `PT2H15M` = 2 horas e 15 minutos
- `PT90M` = 90 minutos (equivalente a 1h 30min)

---

## Testando com cURL

### Listar todos os filmes
```bash
curl -X GET http://localhost:8080/api/filmes
```

### Buscar filme por ID
```bash
curl -X GET http://localhost:8080/api/filmes/1
```

### Criar novo filme
```bash
curl -X POST http://localhost:8080/api/filmes \
  -H "Content-Type: application/json" \
  -d '{
    "nome": "Inception",
    "duracao": "PT2H28M",
    "genero": "FICCAO_CIENTIFICA",
    "classificacao": "A13",
    "ano": 2010,
    "diretor": "Christopher Nolan",
    "elenco": "Leonardo DiCaprio, Joseph Gordon-Levitt",
    "descricao": "Um filme sobre sonhos",
    "avaliacao": 8.8
  }'
```

### Atualizar filme
```bash
curl -X PUT http://localhost:8080/api/filmes/1 \
  -H "Content-Type: application/json" \
  -d '{
    "nome": "Inception - Updated",
    "duracao": "PT2H28M",
    "genero": "FICCAO_CIENTIFICA",
    "classificacao": "A13",
    "ano": 2010,
    "diretor": "Christopher Nolan",
    "avaliacao": 9.0
  }'
```

### Deletar filme
```bash
curl -X DELETE http://localhost:8080/api/filmes/1
```

**Exemplo de resposta com conflito (409):**
```bash
curl -X DELETE http://localhost:8080/api/filmes/1
# Resposta: HTTP 409 Conflict
# {
#   "message": "Não é possível excluir o filme. Existem 3 sessão(ões) associada(s) a ele."
# }
```

---

## Estrutura dos Arquivos Criados

### DTOs (Data Transfer Objects)
- **FilmeRequestDTO**: Usado para criar e atualizar filmes (com validações)
- **FilmeResponseDTO**: Usado para retornar dados dos filmes

### Mapper
- **FilmeMapper**: Interface MapStruct para conversão entre Entity e DTOs

### Service
- **FilmeService**: Contém a lógica de negócio (CRUD completo)
  - Implementa regra de negócio para impedir exclusão de filmes com sessões

### Controller
- **FilmeController**: Endpoints REST da API
  - Trata exceções de negócio retornando status HTTP apropriados

### Entity
- **Filme**: Entidade JPA atualizada com Lombok (@Getter, @Setter)
- **Sessao**: Entidade JPA atualizada com Lombok (@Getter, @Setter)

### Repository
- **FilmeRepository**: Repositório JPA para Filme
- **SessaoRepository**: Repositório JPA para Sessao
  - Métodos para verificar existência de sessões por filme

### Exception
- **BusinessException**: Exceção customizada para regras de negócio

---

## Tecnologias Utilizadas

- **Spring Boot 3.5.4**
- **Spring Data JPA**
- **Spring Validation**
- **MapStruct 1.5.5**
- **Lombok**
- **Java 21**

