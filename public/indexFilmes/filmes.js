let carrossel = document.querySelector('.carrossel');
let currentIndex = 0;

document.addEventListener('DOMContentLoaded', () => {
    const userNameElement = document.getElementById('userName');
    const usuarioLogado = localStorage.getItem('usuarioLogado');

    if (usuarioLogado) {
        userNameElement.textContent = usuarioLogado;
    } else {
        userNameElement.textContent = 'Usuário não logado';
    }

    exibirMidias();
});

const searchInput = document.getElementById('search-input');

function removeAcentos(str) {
    const acentos = {
        'á': 'a', 'à': 'a', 'ã': 'a', 'â': 'a',
        'é': 'e', 'è': 'e', 'ê': 'e',
        'í': 'i', 'ì': 'i', 'î': 'i',
        'ó': 'o', 'ò': 'o', 'õ': 'o', 'ô': 'o',
        'ú': 'u', 'ù': 'u', 'û': 'u', 'ü': 'u',
        'ç': 'c',
        'Á': 'a', 'À': 'a', 'Ã': 'a', 'Â': 'a',
        'É': 'e', 'È': 'e', 'Ê': 'e',
        'Í': 'i', 'Ì': 'i', 'Î': 'i',
        'Ó': 'o', 'Ò': 'o', 'Õ': 'o', 'Ô': 'o',
        'Ú': 'u', 'Ù': 'u', 'Û': 'u',
        'Ç': 'c'
    };
    return str.split('').map(char => acentos[char] || char).join('');
}

searchInput.addEventListener('input', function() {
    const searchTerm = removeAcentos(this.value.toLowerCase());
    const itens = document.querySelectorAll('.carrossel-item');
    itens.forEach(item => {
        const title = removeAcentos(item.querySelector('h3').textContent.toLowerCase());
        if (title.includes(searchTerm)) {
            item.style.display = 'block';
        } else {
            item.style.display = 'none';
        }
    });
});
const exibirMidias = () => {
    const containerGeral = document.getElementById('carrossel');
    const containerFavoritas = document.getElementById('carrossel-favoritas');
    const containerDestaque = document.getElementById('itemDestaque');
    
    containerGeral.innerHTML = '';
    containerFavoritas.innerHTML = '';
    containerDestaque.innerHTML = '';

    let temFavoritas = false;
    let ultimaMidia = null;

    if (localStorage.length === 0) {
        containerGeral.innerHTML = '<p>Nenhuma mídia cadastrada.</p>';
        return;
    }

    for (let i = 0; i < localStorage.length; i++) {
        const chave = localStorage.key(i);
        let midia;
        try {
            midia = JSON.parse(localStorage.getItem(chave));
        } catch (error) {
            console.error('Erro ao ler o item:', chave, error);
            continue;
        }

        if (!midia || !midia._capa || !midia._titulo) {
            console.warn('Mídia inválida', chave);
            continue;
        }

        const midiaElemento = document.createElement('div');
        midiaElemento.classList.add('carrossel-item');

        midiaElemento.innerHTML = `
            <a href="javascript:void(0)" onclick="abrirModal('${chave}')">
                <img src="${midia._capa}" alt="Capa de ${midia._titulo}" style="width: 150px; height: 225px;">
            </a>
            <h3>${midia._titulo}</h3>
            <p><strong>Faixa Etária:</strong> ${midia._faixaEtaria || 'Não especificada'}</p>
            <button onclick="favoritarMidia('${chave}')">${midia.favorita ? 'Desfavoritar' : 'Favoritar'}</button>`;

        if (i === localStorage.length - 1) {
            ultimaMidia = midiaElemento;
            ultimaMidia.classList.add('destaque');
        }

        if (midia.favorita) {
            temFavoritas = true;
            containerFavoritas.appendChild(midiaElemento);
        } else {
            containerGeral.appendChild(midiaElemento);
        }
    }

    if (ultimaMidia) {
        containerDestaque.appendChild(ultimaMidia);
    }

    if (!temFavoritas) {
        containerFavoritas.innerHTML = '<p>Nenhuma mídia favorita.</p>';
    }
};
function abrirModal(chave) {
    const midia = JSON.parse(localStorage.getItem(chave));
    
    const modal = document.getElementById('modal');
    const modalImg = document.getElementById('modal-img');
    const modalTitulo = document.getElementById('modal-titulo');
    const modalDesc = document.getElementById('modal-desc');
    const modalFaixaEtaria = document.getElementById('modal-faixa-etaria');
    const modalLink = document.getElementById('modal-link');

    modalImg.src = midia._capa;
    modalTitulo.textContent = midia._titulo;
    modalDesc.textContent = midia._desc || 'Sem descrição';
    modalFaixaEtaria.textContent = midia._faixaEtaria || 'Não especificada';
    modalLink.href = midia._link;

    modal.style.display = 'flex';

    modalImg.onclick = function() {
        window.open(midia._link, '_blank');
    };
}


window.onclick = function(event) {
    const modal = document.getElementById('modal');
    if (event.target === modal) {
        modal.style.display = 'none';
    }
};
function fecharModal() {
    const modal = document.getElementById('modal');
    modal.style.display = 'none';
}

document.getElementById('close-modal').addEventListener('click', fecharModal);

document.getElementById('modal').addEventListener('click', (event) => {
    if (event.target === document.getElementById('modal')) {
        fecharModal();
    }
});

const favoritarMidia = (chave) => {
    const midia = JSON.parse(localStorage.getItem(chave));

    if (midia) {
        midia.favorita = !midia.favorita;

        localStorage.setItem(chave, JSON.stringify(midia));

        exibirMidias();
    }
};

function limparCache() {
    localStorage.clear();
    sessionStorage.clear();
    alert('Cache limpo!');
    exibirMidias();
}



