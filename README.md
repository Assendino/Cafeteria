# Cafeteria Central — Atividade Final (Desenvolvimento WEB / UEPB)

API REST simples em **Node.js + Express** com persistência em arquivos JSON (`data/`) e front-end simples em **HTML, CSS e JavaScript** separados (`frontend/`).

## Tema do Projeto
- **Tema:** Cafeteria
- **Nome do Projeto/Grupo:** Cafeteria Central
- **Recurso principal:** `/bebidas` (`data/bebidas.json`)
- **Campos padrão:** `id`, `nome`, `preco`
- **Campos específicos do tema:** `tamanhoMl`, `temperatura` (`"quente"` ou `"gelado"`)

## Integrantes do Grupo 

- Edjair rodrigues de oliveira (`edjair.oliveira@aluno.uepb.edu.br`matricula: 2025206510082)
- Pedro Henrique Barbosa Campos de Souza (`p.campos@aluno.uepb.edu.br`matricula: 2025206510043)
- Assendino Rodrigues de Andrade Filho (`rodrigues.f@aluno.uepb.edu.br`Matricula: 2025206510045)
- Caio Henrique Batista de Lima (`Caio.batista@aluno.uepb.edu.br`matricula: 2025206510054)
- Marcos Vincius de Lima de Araujo (`vinicius.l@aluno.uepb.edu.br` matricula: 2025206512000 )
- Antony de Oliveira do Nascimento (`antony.oliveira@aluno.uepb.edu.br`matricula: 2025206510035 )
> Todos os integrantes estão cadastrados em `data/usuarios.json` com senha genérica `1234`. Atualize tanto este arquivo quanto `data/usuarios.json` com os dados reais do grupo antes de publicar no GitHub.

## Estrutura de Pastas

```text
.
├── data/
│   ├── bebidas.json      # Itens do tema Cafeteria
│   └── usuarios.json     # Usuários (integrantes do grupo)
├── frontend/
│   ├── index.html        # Página de listagem, cadastro, edição e exclusão de bebidas
│   ├── login.html        # Página de login e cadastro de usuários
│   ├── style.css         # Estilos separados
│   └── script.js         # Integração com a API via fetch
├── prints/
│   └── README.md         # Checklist dos prints de teste (Thunder Client/Postman/terminal)
├── .gitignore
├── index.js              # Servidor Express, middlewares e rotas
├── package.json
└── README.md
```

## Rotas e Middlewares

### Middlewares Globais (todas as rotas)
- `cors()` — libera requisições do front-end
- `express.json()` — faz leitura do corpo JSON
- **Log global** — imprime no terminal `[Cafeteria Central] [HORÁRIO] MÉTODO ROTA`

### Rotas da API

| Método e Rota | Middlewares específicos | Retorno de sucesso | Principais erros |
| :--- | :--- | :--- | :--- |
| `GET /bebidas` | `verificarArquivo` | `200` (lista de bebidas) | `500` (arquivo ausente) |
| `GET /bebidas/:id` | `verificarArquivo`, `validarId` | `200` (item) | `400` (ID inválido), `404` (não encontrado) |
| `POST /bebidas` | `verificarArquivo`, `validarBebida`, `validarTemperatura` | `201` (criado) | `400` (dados/temperatura inválidos) |
| `PUT /bebidas/:id` | `verificarArquivo`, `validarId`, `validarBebida`, `validarTemperatura` | `200` (atualizado) | `400` (ID/dados/temperatura inválidos), `404` |
| `DELETE /bebidas/:id` | `verificarArquivo`, `validarId` | `204` (sem conteúdo) | `400` (ID inválido), `404` (não encontrado) |
| `POST /usuarios` | `validarUsuario` | `201` (sem senha) | `400` (dados inválidos), `409` (e-mail duplicado) |
| `POST /login` | `validarLogin` | `200` (sem senha) | `400` (faltam campos), `401` (credenciais inválidas) |

## Como Rodar o Projeto

### 1. Instalar dependências (caso não tenha `node_modules`)
```bash
npm install
```

### 2. Iniciar o servidor
```bash
npm start
```
Ou:
```bash
node index.js
```

O servidor ficará disponível em: `http://localhost:3000`

### 3. Abrir o front-end
Com o servidor rodando, acesse `http://localhost:3000` no navegador (ou abra `frontend/index.html` com a extensão **Live Server** do VS Code).

## Prints de Testes
Consulte o guia em [prints/README.md](prints/README.md) para ver a lista exata de capturas do Thunder Client/Postman e do terminal exigidas na avaliação.
