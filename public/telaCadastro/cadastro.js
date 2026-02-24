class Cliente {
    #senha;
    #email;
    #numeroTelefone;
    #nome;
    #cpf;
    
    set pegarSenha(senha) {
        this.#senha = senha;
    }
    set pegarEmail(email) {
        this.#email = email;
    }
    set pegarNumeroTelefone(numeroTelefone) {
        this.#numeroTelefone = numeroTelefone;
    }
    set pegarNome(nome) {
        this.#nome = nome;
    }
    set pegarCpf(cpf) {
        this.#cpf = cpf;
    }
    get retornarSenha() {
        return this.#senha;
    }
    get retornarEmail() {
        return this.#email;
    }
    get retornarNumeroTelefone() {
        return this.#numeroTelefone;
    }
    get retornarNome() {
        return this.#nome;
    }
    get retornarCpf() {
        return this.#cpf;
    }
}

let clientes = [];

document.addEventListener('DOMContentLoaded', () => {
    const togglePassword = document.getElementById('togglePassword');
    const passwordInput = document.getElementById('senha');

    togglePassword.addEventListener('click', function() {
        const type = passwordInput.getAttribute('type') === 'password' ? 'text' : 'password';
        passwordInput.setAttribute('type', type);
        this.textContent = type === 'password' ? '👁️' : '🙈';
    });
});

function formatarCpf(cpf) {
    return cpf.replace(/\D/g, '')
        .replace(/(\d{3})(\d)/, '$1.$2')
        .replace(/(\d{3})(\d)/, '$1.$2')
        .replace(/(\d{3})(\d{1,2})$/, '$1-$2');
}

function validarCpf(cpf) {
    cpf = cpf.replace(/\D/g, '');

    if (cpf.length !== 11) {
        return false;
    }

    if (/^(\d)\1{10}$/.test(cpf)) {
        return false;
    }

    let soma = 0;
    let resto;

    for (let i = 0; i < 9; i++) {
        soma += parseInt(cpf.charAt(i)) * (10 - i);
    }
    resto = (soma * 10) % 11;
    if (resto === 10 || resto === 11) resto = 0;
    if (resto !== parseInt(cpf.charAt(9))) {
        return false;
    }

    soma = 0;
    for (let i = 0; i < 10; i++) {
        soma += parseInt(cpf.charAt(i)) * (11 - i);
    }
    resto = (soma * 10) % 11;
    if (resto === 10 || resto === 11) resto = 0;
    if (resto !== parseInt(cpf.charAt(10))) {
        return false;
    }

    return true;
}

function validarEmail(email) {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
}

function adicionarCliente() {
    const nome = document.getElementById('nome').value;
    let cpf = document.getElementById('cpf').value;
    const email = document.getElementById('email').value;
    const numeroTelefone = document.getElementById('numeroTelefone').value;
    const senha = document.getElementById('senha').value;
    const confirmasenha = document.getElementById('confirmasenha').value;

    cpf = cpf.replace(/\D/g, '');

    if (!nome || !cpf || !email || !numeroTelefone || !senha) {
        exibirMensagem('Preencha todos os campos obrigatórios!', 'erro');
        return;
    }

    if (!validarCpf(cpf)) {
        exibirMensagem('CPF inválido!', 'erro');
        return;
    }

    if (!validarEmail(email)) {
        exibirMensagem('E-mail inválido!', 'erro');
        return;
    }

    if (localStorage.getItem(cpf)) {
        exibirMensagem('CPF já cadastrado!', 'erro');
        return;
    }

    if (confirmasenha && senha !== confirmasenha) {
        exibirMensagem('As senhas não coincidem!', 'erro');
        return;
    }

    const cliente = {
        nome,
        cpf,
        email,
        numeroTelefone,
        senha,
    };

    localStorage.setItem(cpf, JSON.stringify(cliente));
    console.log(localStorage.getItem(cpf));
    

    exibirMensagem('Cliente cadastrado com sucesso!', 'sucesso');
    document.getElementById('nome').value = '';
    document.getElementById('cpf').value = '';
    document.getElementById('email').value = '';
    document.getElementById('numeroTelefone').value = '';
    document.getElementById('senha').value = '';
    document.getElementById('confirmasenha').value = '';
    mostrarCliente(cliente);

    setTimeout(() => {
        window.location.href = '../telaLogin/login.html';
    }, 2000);
}

function mostrarCliente(cliente) {
    console.log(`Cliente cadastrado:`);
    console.log(`Nome: ${cliente.nome}`);
    console.log(`CPF: ${cliente.cpf}`);
    console.log(`E-mail: ${cliente.email}`);
    console.log(`Número de Telefone: ${cliente.numeroTelefone}`);
    console.log('---------------------------');
}

function exibirMensagem(texto, tipo) {
    const mensagem = document.querySelector('.mensagem');
    mensagem.innerText = texto;
    mensagem.className = tipo === 'sucesso' ? 'mensagem mensagem-sucesso' : 'mensagem mensagem-erro';

    setTimeout(() => {
        mensagem.innerText = '';
    }, 1500);
}