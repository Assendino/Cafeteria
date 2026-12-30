const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = 3000;
const NOME_PROJETO = 'Cafeteria Central';

const caminhoBebidas = path.join(__dirname, 'data', 'bebidas.json');
const caminhoUsuarios = path.join(__dirname, 'data', 'usuarios.json');

const TEMPERATURAS_VALIDAS = ['quente', 'gelado'];

// ==========================================
// MIDDLEWARES GLOBAIS
// ==========================================
app.use(cors());
app.use(express.json());

// Log global com nome do projeto/grupo, horário, método e rota
app.use((req, res, next) => {
    const hora = new Date().toLocaleTimeString('pt-BR');
    console.log(`[${NOME_PROJETO}] [${hora}] ${req.method} ${req.originalUrl}`);
    next();
});

// Serve o front-end estático em http://localhost:3000
app.use(express.static(path.join(__dirname, 'frontend')));

// ==========================================
// FUNÇÕES AUXILIARES DE ARQUIVO JSON
// ==========================================
function lerJson(caminho) {
    const conteudo = fs.readFileSync(caminho, 'utf-8');
    return JSON.parse(conteudo);
}

function salvarJson(caminho, dados) {
    fs.writeFileSync(caminho, JSON.stringify(dados, null, 2), 'utf-8');
}

// ==========================================
// MIDDLEWARES ESPECÍFICOS
// ==========================================

// Verifica se o arquivo bebidas.json existe no disco
const verificarArquivo = (req, res, next) => {
    if (!fs.existsSync(caminhoBebidas)) {
        return res.status(500).json({ erro: 'Arquivo bebidas.json não encontrado no servidor.' });
    }
    next();
};

// Valida se o :id é composto apenas por números inteiros positivos
const validarId = (req, res, next) => {
    if (!/^\d+$/.test(req.params.id)) {
        return res.status(400).json({ erro: 'ID inválido: informe apenas números.' });
    }
    next();
};

// Validação padrão dos campos obrigatórios de uma bebida
const validarBebida = (req, res, next) => {
    const { nome, preco, tamanhoMl } = req.body || {};

    if (typeof nome !== 'string' || nome.trim() === '') {
        return res.status(400).json({ erro: 'Nome da bebida é obrigatório.' });
    }

    if (typeof preco !== 'number' || Number.isNaN(preco) || preco <= 0) {
        return res.status(400).json({ erro: 'Preço inválido: deve ser um número maior que 0.' });
    }

    if (typeof tamanhoMl !== 'number' || Number.isNaN(tamanhoMl) || tamanhoMl <= 0) {
        return res.status(400).json({ erro: 'Tamanho (tamanhoMl) inválido: deve ser um número maior que 0.' });
    }

    next();
};

// Regra de negócio exclusiva do tema Cafeteria
const validarTemperatura = (req, res, next) => {
    const { temperatura } = req.body || {};

    if (typeof temperatura !== 'string' || temperatura.trim() === '') {
        return res.status(400).json({ erro: 'Temperatura é obrigatória (quente ou gelado).' });
    }

    const tempNormalizada = temperatura.trim().toLowerCase();
    if (!TEMPERATURAS_VALIDAS.includes(tempNormalizada)) {
        return res.status(400).json({ erro: 'Temperatura inválida: informe "quente" ou "gelado".' });
    }

    req.body.temperatura = tempNormalizada;
    next();
};

// Valida dados de cadastro de usuário
const validarUsuario = (req, res, next) => {
    const { nome, email, senha } = req.body || {};

    if (typeof nome !== 'string' || nome.trim() === '') {
        return res.status(400).json({ erro: 'Nome é obrigatório.' });
    }

    if (typeof email !== 'string' || !email.includes('@')) {
        return res.status(400).json({ erro: 'E-mail válido (contendo @) é obrigatório.' });
    }

    if (senha === undefined || senha === null || String(senha).trim().length < 4) {
        return res.status(400).json({ erro: 'A senha é obrigatória e deve ter pelo menos 4 caracteres.' });
    }

    next();
};

// Valida campos obrigatórios do login
const validarLogin = (req, res, next) => {
    const { email, senha } = req.body || {};

    if (
        typeof email !== 'string' ||
        email.trim() === '' ||
        senha === undefined ||
        senha === null ||
        String(senha).trim() === ''
    ) {
        return res.status(400).json({ erro: 'E-mail e senha são obrigatórios.' });
    }

    next();
};

// ==========================================
// ROTAS DE BEBIDAS (/bebidas)
// ==========================================

// Listagem geral
app.get('/bebidas', verificarArquivo, (req, res) => {
    try {
        const bebidas = lerJson(caminhoBebidas);
        res.status(200).json(bebidas);
    } catch (erro) {
        res.status(500).json({ erro: 'Erro interno ao ler o arquivo de bebidas.' });
    }
});

// Busca por ID
app.get('/bebidas/:id', verificarArquivo, validarId, (req, res) => {
    try {
        const idBuscado = parseInt(req.params.id, 10);
        const bebidas = lerJson(caminhoBebidas);
        const bebida = bebidas.find(b => b.id === idBuscado);

        if (!bebida) {
            return res.status(404).json({ erro: 'Bebida não encontrada.' });
        }

        res.status(200).json(bebida);
    } catch (erro) {
        res.status(500).json({ erro: 'Erro interno ao buscar a bebida.' });
    }
});

// Cadastro
app.post('/bebidas', verificarArquivo, validarBebida, validarTemperatura, (req, res) => {
    try {
        const { nome, preco, tamanhoMl, temperatura } = req.body;
        const bebidas = lerJson(caminhoBebidas);

        const novoId = bebidas.length > 0
            ? Math.max(...bebidas.map(b => b.id)) + 1
            : 1;

        const novaBebida = {
            id: novoId,
            nome: nome.trim(),
            preco,
            tamanhoMl,
            temperatura
        };

        bebidas.push(novaBebida);
        salvarJson(caminhoBebidas, bebidas);

        res.status(201).json({ mensagem: 'Bebida cadastrada com sucesso!', bebida: novaBebida });
    } catch (erro) {
        res.status(500).json({ erro: 'Erro interno ao salvar a bebida.' });
    }
});

// Edição
app.put('/bebidas/:id', verificarArquivo, validarId, validarBebida, validarTemperatura, (req, res) => {
    try {
        const idBuscado = parseInt(req.params.id, 10);
        const { nome, preco, tamanhoMl, temperatura } = req.body;
        const bebidas = lerJson(caminhoBebidas);
        const index = bebidas.findIndex(b => b.id === idBuscado);

        if (index === -1) {
            return res.status(404).json({ erro: 'Bebida não encontrada.' });
        }

        bebidas[index] = {
            id: idBuscado,
            nome: nome.trim(),
            preco,
            tamanhoMl,
            temperatura
        };

        salvarJson(caminhoBebidas, bebidas);

        res.status(200).json({ mensagem: 'Bebida atualizada com sucesso!', bebida: bebidas[index] });
    } catch (erro) {
        res.status(500).json({ erro: 'Erro interno ao atualizar a bebida.' });
    }
});

// Exclusão
app.delete('/bebidas/:id', verificarArquivo, validarId, (req, res) => {
    try {
        const idBuscado = parseInt(req.params.id, 10);
        const bebidas = lerJson(caminhoBebidas);
        const index = bebidas.findIndex(b => b.id === idBuscado);

        if (index === -1) {
            return res.status(404).json({ erro: 'Bebida não encontrada.' });
        }

        bebidas.splice(index, 1);
        salvarJson(caminhoBebidas, bebidas);

        res.status(204).send();
    } catch (erro) {
        res.status(500).json({ erro: 'Erro interno ao excluir a bebida.' });
    }
});

// ==========================================
// ROTAS DE USUÁRIOS E LOGIN
// ==========================================

// Cadastro de usuários
app.post('/usuarios', validarUsuario, (req, res) => {
    try {
        const { nome, email, senha } = req.body;
        const emailNormalizado = email.trim().toLowerCase();
        const usuarios = lerJson(caminhoUsuarios);

        const jaExiste = usuarios.some(u => u.email.toLowerCase() === emailNormalizado);
        if (jaExiste) {
            return res.status(409).json({ erro: 'E-mail já cadastrado.' });
        }

        const novoId = usuarios.length > 0
            ? Math.max(...usuarios.map(u => u.id || 0)) + 1
            : 1;

        const novoUsuario = {
            id: novoId,
            nome: nome.trim(),
            email: emailNormalizado,
            senha: String(senha)
        };

        usuarios.push(novoUsuario);
        salvarJson(caminhoUsuarios, usuarios);

        res.status(201).json({
            mensagem: 'Usuário cadastrado com sucesso!',
            usuario: {
                id: novoUsuario.id,
                nome: novoUsuario.nome,
                email: novoUsuario.email
            }
        });
    } catch (erro) {
        res.status(500).json({ erro: 'Erro interno ao salvar usuário.' });
    }
});

// Login
app.post('/login', validarLogin, (req, res) => {
    try {
        const { email, senha } = req.body;
        const emailNormalizado = email.trim().toLowerCase();
        const usuarios = lerJson(caminhoUsuarios);

        const usuario = usuarios.find(
            u => u.email.toLowerCase() === emailNormalizado && String(u.senha) === String(senha)
        );

        if (!usuario) {
            return res.status(401).json({ erro: 'E-mail ou senha inválidos.' });
        }

        res.status(200).json({
            mensagem: `Bem-vindo(a), ${usuario.nome}!`,
            usuario: {
                id: usuario.id,
                nome: usuario.nome,
                email: usuario.email
            },
            token: `token-cafeteria-${usuario.id}`
        });
    } catch (erro) {
        res.status(500).json({ erro: 'Erro interno ao realizar login.' });
    }
});

app.listen(PORT, () => {
    console.log(`[${NOME_PROJETO}] Servidor rodando em http://localhost:${PORT}`);
});
