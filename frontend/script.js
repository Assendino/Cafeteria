const API_URL = 'http://localhost:3000';

const mensagemEl = document.getElementById('mensagem');

function mostrarMensagem(texto, tipo) {
    if (!mensagemEl) return;
    mensagemEl.textContent = texto;
    mensagemEl.className = `mensagem ${tipo}`;
}

// ==========================================
// PÁGINA DE BEBIDAS (index.html)
// ==========================================
const formBebida = document.getElementById('form-bebida');
const tabelaBebidas = document.getElementById('tabela-bebidas');
const tituloForm = document.getElementById('titulo-form');
const btnCancelar = document.getElementById('btn-cancelar');

const inputId = document.getElementById('bebida-id');
const inputNome = document.getElementById('nome');
const inputPreco = document.getElementById('preco');
const inputTamanhoMl = document.getElementById('tamanhoMl');
const selectTemperatura = document.getElementById('temperatura');

function limparFormularioBebida() {
    if (!formBebida) return;
    formBebida.reset();
    inputId.value = '';
    tituloForm.textContent = 'Cadastrar Bebida';
    btnCancelar.classList.add('oculto');
}

function preencherFormularioEdicao(bebida) {
    inputId.value = bebida.id;
    inputNome.value = bebida.nome;
    inputPreco.value = bebida.preco;
    inputTamanhoMl.value = bebida.tamanhoMl;
    selectTemperatura.value = bebida.temperatura;
    tituloForm.textContent = `Editar Bebida #${bebida.id}`;
    btnCancelar.classList.remove('oculto');
}

async function carregarBebidas() {
    if (!tabelaBebidas) return;

    try {
        const resposta = await fetch(`${API_URL}/bebidas`);
        const dados = await resposta.json();

        tabelaBebidas.innerHTML = '';

        if (!resposta.ok) {
            mostrarMensagem(dados.erro || 'Erro ao carregar bebidas.', 'erro');
            return;
        }

        if (dados.length === 0) {
            const tr = document.createElement('tr');
            const td = document.createElement('td');
            td.colSpan = 6;
            td.textContent = 'Nenhuma bebida cadastrada.';
            tr.appendChild(td);
            tabelaBebidas.appendChild(tr);
            return;
        }

        dados.forEach(bebida => {
            const tr = document.createElement('tr');

            const tdId = document.createElement('td');
            tdId.textContent = bebida.id;

            const tdNome = document.createElement('td');
            tdNome.textContent = bebida.nome;

            const tdPreco = document.createElement('td');
            tdPreco.textContent = `R$ ${Number(bebida.preco).toFixed(2)}`;

            const tdTamanho = document.createElement('td');
            tdTamanho.textContent = `${bebida.tamanhoMl} ml`;

            const tdTemp = document.createElement('td');
            tdTemp.textContent = bebida.temperatura;

            const tdAcoes = document.createElement('td');

            const btnEditar = document.createElement('button');
            btnEditar.type = 'button';
            btnEditar.textContent = 'Editar';
            btnEditar.addEventListener('click', () => preencherFormularioEdicao(bebida));

            const btnExcluir = document.createElement('button');
            btnExcluir.type = 'button';
            btnExcluir.textContent = 'Excluir';
            btnExcluir.className = 'btn-excluir';
            btnExcluir.addEventListener('click', () => excluirBebida(bebida.id));

            tdAcoes.appendChild(btnEditar);
            tdAcoes.appendChild(btnExcluir);

            tr.appendChild(tdId);
            tr.appendChild(tdNome);
            tr.appendChild(tdPreco);
            tr.appendChild(tdTamanho);
            tr.appendChild(tdTemp);
            tr.appendChild(tdAcoes);

            tabelaBebidas.appendChild(tr);
        });
    } catch (erro) {
        mostrarMensagem('Não foi possível conectar ao servidor.', 'erro');
    }
}

async function excluirBebida(id) {
    try {
        const resposta = await fetch(`${API_URL}/bebidas/${id}`, {
            method: 'DELETE'
        });

        if (resposta.status === 204) {
            mostrarMensagem('Bebida excluída com sucesso!', 'sucesso');
            carregarBebidas();
            return;
        }

        const dados = await resposta.json();
        mostrarMensagem(dados.erro || 'Erro ao excluir bebida.', 'erro');
    } catch (erro) {
        mostrarMensagem('Não foi possível conectar ao servidor.', 'erro');
    }
}

formBebida?.addEventListener('submit', async (evento) => {
    evento.preventDefault();

    const id = inputId.value;
    const bebida = {
        nome: inputNome.value,
        preco: Number(inputPreco.value),
        tamanhoMl: Number(inputTamanhoMl.value),
        temperatura: selectTemperatura.value
    };

    const url = id ? `${API_URL}/bebidas/${id}` : `${API_URL}/bebidas`;
    const metodo = id ? 'PUT' : 'POST';

    try {
        const resposta = await fetch(url, {
            method: metodo,
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(bebida)
        });

        const dados = await resposta.json();

        if (!resposta.ok) {
            mostrarMensagem(dados.erro || 'Erro ao salvar bebida.', 'erro');
            return;
        }

        mostrarMensagem(dados.mensagem, 'sucesso');
        limparFormularioBebida();
        carregarBebidas();
    } catch (erro) {
        mostrarMensagem('Não foi possível conectar ao servidor.', 'erro');
    }
});

btnCancelar?.addEventListener('click', limparFormularioBebida);

carregarBebidas();

// ==========================================
// PÁGINA DE LOGIN E USUÁRIOS (login.html)
// ==========================================
const formLogin = document.getElementById('form-login');
const formUsuario = document.getElementById('form-usuario');

formLogin?.addEventListener('submit', async (evento) => {
    evento.preventDefault();

    const credenciais = {
        email: document.getElementById('login-email').value,
        senha: document.getElementById('login-senha').value
    };

    try {
        const resposta = await fetch(`${API_URL}/login`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(credenciais)
        });

        const dados = await resposta.json();

        if (!resposta.ok) {
            mostrarMensagem(dados.erro || 'Erro ao fazer login.', 'erro');
            return;
        }

        mostrarMensagem(dados.mensagem, 'sucesso');
        formLogin.reset();
    } catch (erro) {
        mostrarMensagem('Não foi possível conectar ao servidor.', 'erro');
    }
});

formUsuario?.addEventListener('submit', async (evento) => {
    evento.preventDefault();

    const novoUsuario = {
        nome: document.getElementById('usuario-nome').value,
        email: document.getElementById('usuario-email').value,
        senha: document.getElementById('usuario-senha').value
    };

    try {
        const resposta = await fetch(`${API_URL}/usuarios`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(novoUsuario)
        });

        const dados = await resposta.json();

        if (!resposta.ok) {
            mostrarMensagem(dados.erro || 'Erro ao cadastrar usuário.', 'erro');
            return;
        }

        mostrarMensagem(dados.mensagem, 'sucesso');
        formUsuario.reset();
    } catch (erro) {
        mostrarMensagem('Não foi possível conectar ao servidor.', 'erro');
    }
});
