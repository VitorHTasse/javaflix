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

function validarCliente() {
    const cpf = document.getElementById('cpf').value;
    const senha = document.getElementById('senha').value;

    if (!cpf || !senha) {
        document.getElementById('mensagem').innerText = 'PREENCHA TODOS OS CAMPOS!';
        document.getElementById('mensagem').style.color = 'red';
        return;
    }

    const cpfFormatado = cpf.replace(/\D/g, '').trim();
    const clienteData = localStorage.getItem(cpfFormatado);

    if (!clienteData) {
        document.getElementById('mensagem').innerText = 'CPF não cadastrado!';
        document.getElementById('mensagem').style.color = 'red';
        return;
    }

    const cliente = JSON.parse(clienteData);

    if (cliente.senha !== senha) {
        document.getElementById('mensagem').innerText = 'Senha incorreta!';
        document.getElementById('mensagem').style.color = 'red';
        return;
    }

    localStorage.setItem('usuarioLogado', cliente.nome);

    document.getElementById('mensagem').innerText = 'Login bem-sucedido!';
    document.getElementById('mensagem').style.color = 'green';

    setTimeout(() => {
        window.location.href = './../indexFilmes/filmes.html';
    }, 500);
}


