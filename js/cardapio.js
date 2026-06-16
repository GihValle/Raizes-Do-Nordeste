// VERIFICAÇÃO DE LOGIN
if (sessionStorage.getItem('usuarioLogado') !== 'true') {
    window.location.href = '../pages/login.html';
}

const email = sessionStorage.getItem('usuarioEmail');
document.getElementById('userNome').innerHTML = email ? email.split('@')[0] : 'Usuário';

// CARDÁPIO POR UNIDADE
const cardapios = {
    "São Paulo - SP": {
        pratos: [
            { id: 1, nome: "Acarajé", preco: 14.90, desc: "Bolinho de feijão frito com vatapá e camarão", img: "acaraje.jpg" },
            { id: 2, nome: "Baião de Dois", preco: 26.90, desc: "Arroz e feijão verde com queijo coalho", img: "baiaoDeDois.jpg" },
            { id: 3, nome: "Carne de Sol", preco: 34.90, desc: "Carne de sol grelhada com macaxeira", img: "carneSolcomMacaxeira.jpg" },
            { id: 4, nome: "Cuscuz", preco: 16.90, desc: "Cuscuz de milho com ovos e queijo", img: "cuscuzNordestino.jpg" }
        ],
        bebidas: [
            { id: 101, nome: "Suco de Caju", preco: 7.90, desc: "Natural", img: "suco-caju.jpg" },
            { id: 102, nome: "Refrigerante", preco: 6.90, desc: "Lata", img: "refri-lata.jpg" }
        ],
        acompanhamentos: [
            { id: 201, nome: "Farofa", preco: 5.90, desc: "Especial", img: "farofa.jpg" },
            { id: 202, nome: "Queijo Coalho", preco: 7.90, desc: "Grelhado", img: "queijo-coalho.jpg" }
        ],
        sobremesas: [
            { id: 301, nome: "Pudim", preco: 8.90, desc: "Caseiro", img: "pudim.jpg" },
            { id: 302, nome: "Cartola", preco: 12.90, desc: "Manga com queijo", img: "cartola.jpg" }
        ]
    },
    "Salvador - BA": {
        pratos: [
            { id: 1, nome: "Acarajé Baiano", preco: 12.90, desc: "Tradicional com vatapá", img: "acaraje.jpg" },
            { id: 2, nome: "Moqueca", preco: 42.90, desc: "Peixe com dendê", img: "moqueca.jpg" }
        ],
        bebidas: [
            { id: 101, nome: "Água de Coco", preco: 5.90, desc: "Natural", img: "agua-coco.jpg" }
        ],
        acompanhamentos: [
            { id: 201, nome: "Farofa de Dendê", preco: 6.90, desc: "Especial", img: "farofa.jpg" }
        ],
        sobremesas: [
            { id: 301, nome: "Pudim", preco: 8.90, desc: "Caseiro", img: "pudim.jpg" }
        ]
    },
    "Recife - PE": {
        pratos: [
            { id: 1, nome: "Acarajé", preco: 13.90, desc: "Com caruru", img: "acaraje.jpg" },
            { id: 2, nome: "Caldeirada", preco: 38.90, desc: "Peixes e frutos do mar", img: "caldeirada.jpg" }
        ],
        bebidas: [
            { id: 101, nome: "Suco de Maracujá", preco: 7.90, desc: "Natural", img: "suco-maracuja.jpg" }
        ],
        acompanhamentos: [
            { id: 201, nome: "Pirão", preco: 5.90, desc: "Tradicional", img: "pirao.jpg" }
        ],
        sobremesas: [
            { id: 301, nome: "Bolo de Rolo", preco: 9.90, desc: "Típico", img: "bolo-rolo.jpg" }
        ]
    },
    "Rio de Janeiro - RJ": {
        pratos: [
            { id: 1, nome: "Acarajé Carioca", preco: 16.90, desc: "Com catupiry", img: "acaraje.jpg" },
            { id: 2, nome: "Baião Carioca", preco: 28.90, desc: "Com costelinha", img: "baiaoDeDois.jpg" }
        ],
        bebidas: [
            { id: 101, nome: "Cerveja", preco: 10.90, desc: "Gelada", img: "cerveja.jpg" }
        ],
        acompanhamentos: [
            { id: 201, nome: "Farofa", preco: 6.90, desc: "Com bacon", img: "farofa.jpg" }
        ],
        sobremesas: [
            { id: 301, nome: "Pudim", preco: 9.90, desc: "De leite", img: "pudim.jpg" }
        ]
    },
    "Fortaleza - CE": {
        pratos: [
            { id: 1, nome: "Peixada Cearense", preco: 39.90, desc: "Peixe com legumes", img: "peixada.jpg" },
            { id: 2, nome: "Baião Cearense", preco: 24.90, desc: "Com carne de sol", img: "baiaoDeDois.jpg" }
        ],
        bebidas: [
            { id: 101, nome: "Água de Coco", preco: 5.90, desc: "Natural", img: "agua-coco.jpg" }
        ],
        acompanhamentos: [
            { id: 201, nome: "Arroz de Leite", preco: 5.90, desc: "Cremoso", img: "arroz-leite.jpg" }
        ],
        sobremesas: [
            { id: 301, nome: "Sorvete de Tapioca", preco: 7.90, desc: "Artesanal", img: "sorvete.jpg" }
        ]
    }
};

let cardapioAtual = cardapios["São Paulo - SP"];
let pesquisa = '';
let catAtual = 'pratos';
let itemSelecionado = null;

// FUNÇÕES DO CARDÁPIO
function carregarCardapio() {
    const unidade = document.getElementById('localizacaoSelect').value;
    cardapioAtual = cardapios[unidade] || cardapios["São Paulo - SP"];
    filtrarExibir();
}

function filtrarExibir() {
    const categoria = cardapioAtual[catAtual] || [];
    let items = categoria;
    
    if (pesquisa) {
        items = items.filter(item => 
            item.nome.toLowerCase().includes(pesquisa.toLowerCase()) ||
            item.desc.toLowerCase().includes(pesquisa.toLowerCase())
        );
    }
    
    const container = document.getElementById('itemsList');
    
    if (items.length === 0) {
        container.innerHTML = '<div class="sem-resultado">🔍<br>Nenhum item encontrado</div>';
        return;
    }
    
    container.innerHTML = items.map(item => `
        <div class="item" data-id="${item.id}" data-nome="${item.nome}" data-preco="${item.preco}" data-desc="${item.desc}" data-img="${item.img}">
            <img src="../assets/image/pratos/${item.img}" alt="${item.nome}" onerror="this.src='../assets/image/pratos/placeholder.jpg'">
            <div class="item-info">
                <div class="item-nome">${item.nome}</div>
                <div class="item-desc">${item.desc.substring(0, 60)}${item.desc.length > 60 ? '...' : ''}</div>
                <div class="item-preco">R$ ${item.preco.toFixed(2)}</div>
                <button class="btn-add" onclick="abrirPopupPrato(this)">Ver detalhes</button>
            </div>
        </div>
    `).join('');
}

// POP-UP DO PRATO
function abrirPopupPrato(botao) {
    const item = botao.closest('.item');
    itemSelecionado = {
        id: parseInt(item.dataset.id),
        nome: item.dataset.nome,
        preco: parseFloat(item.dataset.preco),
        desc: item.dataset.desc,
        img: item.dataset.img
    };
    
    document.getElementById('popupPratoImg').src = `../assets/image/pratos/${itemSelecionado.img}`;
    document.getElementById('popupPratoNome').innerHTML = itemSelecionado.nome;
    document.getElementById('popupPratoDesc').innerHTML = itemSelecionado.desc;
    document.getElementById('popupPratoPreco').innerHTML = `R$ ${itemSelecionado.preco.toFixed(2)}`;
    document.getElementById('comentarioPrato').value = '';
    
    document.getElementById('popupPrato').classList.add('show');
}

function fecharPopupPrato() {
    document.getElementById('popupPrato').classList.remove('show');
    itemSelecionado = null;
}

function adicionarComObservacao() {
    if (!itemSelecionado) return;
    
    const comentario = document.getElementById('comentarioPrato').value.trim();
    let carrinho = JSON.parse(localStorage.getItem('carrinho')) || [];
    const existe = carrinho.find(item => item.id === itemSelecionado.id);
    
    if (existe) {
        existe.quantidade++;
        if (comentario) existe.observacao = comentario;
    } else {
        carrinho.push({
            id: itemSelecionado.id,
            nome: itemSelecionado.nome,
            preco: itemSelecionado.preco,
            quantidade: 1,
            observacao: comentario || ''
        });
    }
    
    localStorage.setItem('carrinho', JSON.stringify(carrinho));
    atualizarCarrinhoCount();
    
    let msg = `${itemSelecionado.nome} adicionado ao carrinho!`;
    if (comentario) msg += ` 📝 "${comentario.substring(0, 30)}${comentario.length > 30 ? '...' : ''}"`;
    mostrarMsg(msg);
    fecharPopupPrato();
}

// FUNÇÕES DO CARRINHO
function atualizarCarrinhoCount() {
    const carrinho = JSON.parse(localStorage.getItem('carrinho')) || [];
    const total = carrinho.reduce((s, i) => s + i.quantidade, 0);
    const countSpan = document.getElementById('carrinhoCount');
    if (countSpan) countSpan.textContent = total;
}

function mostrarMsg(texto) {
    const msg = document.createElement('div');
    msg.className = 'mensagem';
    msg.innerHTML = texto;
    document.body.appendChild(msg);
    setTimeout(() => msg.remove(), 2500);
}

// EVENTOS
document.getElementById('localizacaoSelect').addEventListener('change', () => {
    carregarCardapio();
    mostrarMsg('Cardápio atualizado!');
});

document.getElementById('pesquisa').addEventListener('input', (e) => {
    pesquisa = e.target.value;
    filtrarExibir();
});

document.querySelectorAll('.cat').forEach(btn => {
    btn.addEventListener('click', () => {
        document.querySelectorAll('.cat').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        catAtual = btn.dataset.cat;
        filtrarExibir();
    });
});

document.querySelectorAll('.opcao-entrega').forEach(btn => {
    btn.addEventListener('click', () => {
        document.querySelectorAll('.opcao-entrega').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        
        const isRetirada = btn.dataset.tipo === 'retirada';
        document.getElementById('dataEntrega').innerHTML = isRetirada ? 'Hoje, 30 min' : 'Hoje, 18:00-18:30';
        document.getElementById('valorMinimo').innerHTML = isRetirada ? 'R$ 15,00' : 'R$ 20,00';
        document.getElementById('tempoPreparo').innerHTML = isRetirada ? '15-20 min' : '30-40 min';
    });
});

document.getElementById('fecharPopupPrato')?.addEventListener('click', fecharPopupPrato);
document.getElementById('cancelarPopup')?.addEventListener('click', fecharPopupPrato);
document.getElementById('adicionarComObservacao')?.addEventListener('click', adicionarComObservacao);
document.getElementById('popupPrato')?.addEventListener('click', (e) => {
    if (e.target === document.getElementById('popupPrato')) fecharPopupPrato();
});

// Menu do usuário
const usuarioBtn = document.getElementById('usuarioBtn');
const menuDropdown = document.getElementById('menuDropdown');

usuarioBtn?.addEventListener('click', (e) => {
    e.stopPropagation();
    menuDropdown.classList.toggle('show');
});

document.addEventListener('click', () => {
    menuDropdown?.classList.remove('show');
});

// Logout
document.getElementById('logoutBtn')?.addEventListener('click', () => {
    sessionStorage.removeItem('usuarioLogado');
    sessionStorage.removeItem('usuarioEmail');
    window.location.href = '../index.html';
});

// INICIALIZAR
carregarCardapio();
atualizarCarrinhoCount();

window.abrirPopupPrato = abrirPopupPrato;
window.adicionarComObservacao = adicionarComObservacao;