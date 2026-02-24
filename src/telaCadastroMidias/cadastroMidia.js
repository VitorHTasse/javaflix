class Midia {
    constructor(titulo, desc, faixaEtaria, capa, link) {
        this._titulo = titulo;
        this._desc = desc;
        this._faixaEtaria = faixaEtaria;
        this._capa = capa;
        this._link = link;
    }

    get titulo() {
        return this._titulo;
    }

    set titulo(titulo) {
        this._titulo = titulo;
    }

    get desc() {
        return this._desc;
    }

    set desc(desc) {
        this._desc = desc;
    }

    get faixaEtaria() {
        return this._faixaEtaria;
    }

    set faixaEtaria(faixaEtaria) {
        this._faixaEtaria = faixaEtaria;
    }

    get capa() {
        return this._capa;
    }

    set capa(capa) {
        this._capa = capa;
    }

    get link() {
        return this._link;
    }

    set link(link) {
        this._link = link;
    }
}

let midias = [];

const carregarCapa = (capaInput) => {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve(reader.result);
        reader.onerror = () => reject('Erro ao carregar a imagem');
        reader.readAsDataURL(capaInput.files[0]);
    });
};

const adicionarMidia = async () => {
    const titulo = document.getElementById('titulo').value;
    const desc = document.getElementById('desc').value;
    const faixaEtaria = document.getElementById('faixaEtaria').value;
    const link = document.getElementById('link').value;
    const capaInput = document.getElementById('capa');

    if (!titulo || !desc || !faixaEtaria || !capaInput.files.length || !link) {
        exibirMensagem('Preencha todos os campos obrigatórios!', 'erro');
        return;
    }

    if (localStorage.getItem(titulo)) {
        exibirMensagem('Título já cadastrado!', 'erro');
        return;
    }

    try {
        const capa = await carregarCapa(capaInput);
        console.log("Imagem carregada com sucesso:", capa);
        const novaMidia = new Midia(titulo, desc, faixaEtaria, capa, link);
        localStorage.setItem(titulo, JSON.stringify(novaMidia));
        
        localStorage.setItem('ultimaMidia', titulo);
        console.log("Mídia salva no localStorage:", novaMidia);

        exibirMensagem('Mídia cadastrada com sucesso!', 'sucesso');
    
        setTimeout(() => {
            location.reload()
        }, 2000);
    } catch (error) {
        exibirMensagem('Erro ao carregar a imagem!', 'erro');
        console.error("Erro ao carregar a imagem:", error);
    }
};


const exibirMensagem = (texto, tipo) => {
    const mensagem = document.querySelector('.mensagem');
    mensagem.innerText = texto;
    mensagem.className = tipo == 'sucesso' ? 'mensagem mensagem-sucesso' : 'mensagem mensagem-erro';

    setTimeout(() => {
        mensagem.innerText = '';
    }, 1500);
};
