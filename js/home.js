// VERIFICAÇÃO DE LOGIN
if (sessionStorage.getItem('usuarioLogado') !== 'true') {
    window.location.href = '../pages/login.html';
}

// Nome do usuário
const email = sessionStorage.getItem('usuarioEmail');
document.getElementById('userNome').innerHTML = email ? email.split('@')[0] : 'Usuário';

// CARDÁPIOS POR UNIDADE
const cardapiosPorUnidade = {
    "São Paulo - SP": {
        pratos: [
            { id: 1, nome: "Acarajé Paulista", preco: 14.90, descricao: "Bolinho de feijão frito com vatapá e camarão", imagem: "acaraje.jpg" },
            { id: 2, nome: "Baião de Dois", preco: 26.90, descricao: "Arroz e feijão verde com queijo coalho", imagem: "baiaoDeDois.jpg" },
            { id: 3, nome: "Carne de Sol c/ Macaxeira", preco: 34.90, descricao: "Carne de sol grelhada com macaxeira", imagem: "carneSolcomMacaxeira.jpg" },
            { id: 4, nome: "Cuscuz Nordestino", preco: 16.90, descricao: "Cuscuz de milho com ovos e queijo", imagem: "cuscuzNordestino.jpg" }
        ],
        promocoes: [
            { id: 5, nome: "Combo Paulista", preco: 29.90, descricao: "Prato + Refrigerante", badge: "🔥 Oferta" }
        ]
    },
    "Rio de Janeiro - RJ": {
        pratos: [
            { id: 1, nome: "Acarajé Carioca", preco: 16.90, descricao: "Acarajé especial com camarão e catupiry", imagem: "acaraje.jpg" },
            { id: 2, nome: "Baião Carioca", preco: 28.90, descricao: "Com costelinha suína e queijo", imagem: "baiaoDeDois.jpg" },
            { id: 3, nome: "Carne de Sol Carioca", preco: 36.90, descricao: "Com pirão e feijão verde", imagem: "carneSolcomMacaxeira.jpg" },
            { id: 4, nome: "Cuscuz Carioca", preco: 18.90, descricao: "Com legumes e frutos do mar", imagem: "cuscuzNordestino.jpg" }
        ],
        promocoes: [
            { id: 5, nome: "Combo Carioca", preco: 32.90, descricao: "Prato + Sobremesa", badge: "🔥 Oferta" }
        ]
    },
    "Salvador - BA": {
        pratos: [
            { id: 1, nome: "Acarajé Baiano", preco: 12.90, descricao: "Tradicional com vatapá e camarão seco", imagem: "acaraje.jpg" },
            { id: 2, nome: "Baião Baiano", preco: 24.90, descricao: "Com queijo coalho da região", imagem: "baiaoDeDois.jpg" },
            { id: 3, nome: "Carne de Sol Baiana", preco: 32.90, descricao: "Com macaxeira e manteiga de garrafa", imagem: "carneSolcomMacaxeira.jpg" },
            { id: 4, nome: "Moqueca na Folha", preco: 42.90, descricao: "Peixe com azeite de dendê", imagem: "cuscuzNordestino.jpg" }
        ],
        promocoes: [
            { id: 5, nome: "Moqueca + 2 Refris", preco: 49.90, descricao: "Moqueca para 2 pessoas", badge: "🔥 Oferta" }
        ]
    },
    "Recife - PE": {
        pratos: [
            { id: 1, nome: "Acarajé Pernambucano", preco: 13.90, descricao: "Com caruru e vatapá", imagem: "acaraje.jpg" },
            { id: 2, nome: "Baião Pernambucano", preco: 25.90, descricao: "Com nata e queijo coalho", imagem: "baiaoDeDois.jpg" },
            { id: 3, nome: "Carne de Sol", preco: 33.90, descricao: "Com pirão e feijão", imagem: "carneSolcomMacaxeira.jpg" },
            { id: 4, nome: "Caldeirada", preco: 38.90, descricao: "Peixes e frutos do mar", imagem: "cuscuzNordestino.jpg" }
        ],
        promocoes: [
            { id: 5, nome: "Caldeirada + 1 Refri", preco: 44.90, descricao: "Para 2 pessoas", badge: "🔥 Oferta" }
        ]
    },
    "Fortaleza - CE": {
        pratos: [
            { id: 1, nome: "Acarajé Cearense", preco: 13.90, descricao: "Com camarão seco", imagem: "acaraje.jpg" },
            { id: 2, nome: "Baião Cearense", preco: 24.90, descricao: "Com carne de sol desfiada", imagem: "baiaoDeDois.jpg" },
            { id: 3, nome: "Carne de Sol", preco: 31.90, descricao: "Com arroz de leite", imagem: "carneSolcomMacaxeira.jpg" },
            { id: 4, nome: "Peixada Cearense", preco: 39.90, descricao: "Peixe com legumes", imagem: "cuscuzNordestino.jpg" }
        ],
        promocoes: [
            { id: 5, nome: "Peixada + 2 Refris", preco: 49.90, descricao: "Serve 2 pessoas", badge: "🔥 Oferta" }
        ]
    },
    "Belo Horizonte - MG": {
        pratos: [
            { id: 1, nome: "Acarajé Mineiro", preco: 15.90, descricao: "Com queijo canastra", imagem: "acaraje.jpg" },
            { id: 2, nome: "Baião Mineiro", preco: 27.90, descricao: "Com costelinha de porco", imagem: "baiaoDeDois.jpg" },
            { id: 3, nome: "Carne de Sol", preco: 35.90, descricao: "Com tutu de feijão", imagem: "carneSolcomMacaxeira.jpg" },
            { id: 4, nome: "Cuscuz Mineiro", preco: 17.90, descricao: "Com frango caipira", imagem: "cuscuzNordestino.jpg" }
        ],
        promocoes: [
            { id: 5, nome: "Combo Mineiro", preco: 31.90, descricao: "Prato + Cerveja", badge: "🔥 Oferta" }
        ]
    },
    "Porto Alegre - RS": {
        pratos: [
            { id: 1, nome: "Acarajé Gaúcho", preco: 15.90, descricao: "Com camarão e catupiry", imagem: "acaraje.jpg" },
            { id: 2, nome: "Baião Gaúcho", preco: 26.90, descricao: "Com charque e queijo", imagem: "baiaoDeDois.jpg" },
            { id: 3, nome: "Carne de Sol", preco: 34.90, descricao: "Com mandioca e chimichurri", imagem: "carneSolcomMacaxeira.jpg" },
            { id: 4, nome: "Cuscuz Gaúcho", preco: 16.90, descricao: "Com linguiça e ovos", imagem: "cuscuzNordestino.jpg" }
        ],
        promocoes: [
            { id: 5, nome: "Combo Gaúcho", preco: 30.90, descricao: "Prato + Chopp", badge: "🔥 Oferta" }
        ]
    },
    "Brasília - DF": {
        pratos: [
            { id: 1, nome: "Acarajé Candango", preco: 15.90, descricao: "Com vatapá especial", imagem: "acaraje.jpg" },
            { id: 2, nome: "Baião Candango", preco: 27.90, descricao: "Com queijo e carne de sol", imagem: "baiaoDeDois.jpg" },
            { id: 3, nome: "Carne de Sol", preco: 35.90, descricao: "Com macaxeira e pirão", imagem: "carneSolcomMacaxeira.jpg" },
            { id: 4, nome: "Cuscuz Candango", preco: 17.90, descricao: "Com frango e legumes", imagem: "cuscuzNordestino.jpg" }
        ],
        promocoes: [
            { id: 5, nome: "Combo Brasília", preco: 32.90, descricao: "Prato + Sobremesa", badge: "🔥 Oferta" }
        ]
    }
};

const unidadePadrao = "São Paulo - SP";

// FUNÇÕES DO CARDÁPIO
function carregarCardapioPorUnidade(unidade) {
    const cardapio = cardapiosPorUnidade[unidade];
    if (!cardapio) return;
    
    const gridCardapio = document.getElementById('gridCardapio');
    if (gridCardapio) {
        gridCardapio.innerHTML = cardapio.pratos.map(prato => `
            <article class="card-prato" data-id="${prato.id}" data-nome="${prato.nome}" data-preco="${prato.preco}">
                <img src="../assets/image/pratos/${prato.imagem}" alt="${prato.nome}">
                <h3>${prato.nome}</h3>
                <p class="descricao">${prato.descricao}</p>
                <p class="preco">R$ ${prato.preco.toFixed(2)}</p>
                <button class="btn-pedir">Pedir</button>
            </article>
        `).join('');
        atribuirEventosPedido();
    }
    
    const gridPromocoes = document.getElementById('gridPromocoes');
    if (gridPromocoes && cardapio.promocoes) {
        gridPromocoes.innerHTML = cardapio.promocoes.map(promo => `
            <article class="card-promocao" data-id="${promo.id}" data-nome="${promo.nome}" data-preco="${promo.preco}">
                <span class="tag-promocao">${promo.badge}</span>
                <h3>${promo.nome}</h3>
                <p>${promo.descricao}</p>
                <p class="preco-promo">R$ ${promo.preco.toFixed(2)}</p>
                <button class="btn-pedir-promo">Pedir</button>
            </article>
        `).join('');
        atribuirEventosPromocao();
    }
    
    mostrarMensagem(`🍽️ Cardápio da unidade ${unidade} carregado!`, '#4E7A4A');
}

function handlePedidoClick(e) {
    const card = e.target.closest('.card-prato');
    if (!card) return;
    
    let carrinho = JSON.parse(localStorage.getItem('carrinho')) || [];
    const itemExistente = carrinho.find(item => item.id == card.dataset.id);
    
    if (itemExistente) {
        itemExistente.quantidade++;
    } else {
        carrinho.push({ 
            id: card.dataset.id, 
            nome: card.dataset.nome, 
            preco: parseFloat(card.dataset.preco), 
            quantidade: 1 
        });
    }
    
    localStorage.setItem('carrinho', JSON.stringify(carrinho));
    atualizarCarrinhoCount();
    mostrarMensagem(`${card.dataset.nome} adicionado ao carrinho!`, '#4E7A4A');
}

function handlePromoClick(e) {
    const card = e.target.closest('.card-promocao');
    if (!card) return;
    
    let carrinho = JSON.parse(localStorage.getItem('carrinho')) || [];
    const itemExistente = carrinho.find(item => item.id == card.dataset.id);
    
    if (itemExistente) {
        itemExistente.quantidade++;
    } else {
        carrinho.push({ 
            id: card.dataset.id, 
            nome: card.dataset.nome, 
            preco: parseFloat(card.dataset.preco), 
            quantidade: 1 
        });
    }
    
    localStorage.setItem('carrinho', JSON.stringify(carrinho));
    atualizarCarrinhoCount();
    mostrarMensagem(`${card.dataset.nome} adicionado ao carrinho!`, '#4E7A4A');
}

function atribuirEventosPedido() {
    document.querySelectorAll('.btn-pedir').forEach(btn => {
        btn.removeEventListener('click', handlePedidoClick);
        btn.addEventListener('click', handlePedidoClick);
    });
}

function atribuirEventosPromocao() {
    document.querySelectorAll('.btn-pedir-promo').forEach(btn => {
        btn.removeEventListener('click', handlePromoClick);
        btn.addEventListener('click', handlePromoClick);
    });
}

// INICIALIZAÇÃO DA UNIDADE
const select = document.getElementById('localizacaoSelect');
const unidadeSalva = localStorage.getItem('unidadeSelecionada');

if (unidadeSalva && cardapiosPorUnidade[unidadeSalva]) {
    select.value = unidadeSalva;
    carregarCardapioPorUnidade(unidadeSalva);
} else {
    select.value = unidadePadrao;
    carregarCardapioPorUnidade(unidadePadrao);
}

select.addEventListener('change', () => {
    const unidade = select.value;
    if (unidade && cardapiosPorUnidade[unidade]) {
        localStorage.setItem('unidadeSelecionada', unidade);
        carregarCardapioPorUnidade(unidade);
    }
});

// FUNÇÕES DO CARRINHO
function atualizarCarrinhoCount() {
    const carrinho = JSON.parse(localStorage.getItem('carrinho')) || [];
    const total = carrinho.reduce((s, i) => s + i.quantidade, 0);
    const countSpan = document.getElementById('carrinhoCount');
    if (countSpan) countSpan.textContent = total;
}
atualizarCarrinhoCount();

// DROPDOWNS
const usuarioBtn = document.getElementById('usuarioBtn');
const menuDropdown = document.getElementById('menuDropdown');
const pedidosBtn = document.getElementById('pedidosBtn');
const pedidosMenu = document.getElementById('pedidosMenu');

usuarioBtn?.addEventListener('click', (e) => {
    e.stopPropagation();
    menuDropdown.classList.toggle('show');
});

pedidosBtn?.addEventListener('click', (e) => {
    e.stopPropagation();
    pedidosMenu.classList.toggle('show');
});

document.addEventListener('click', () => {
    menuDropdown?.classList.remove('show');
    pedidosMenu?.classList.remove('show');
});

// POP-UP DE PEDIDO EM ANDAMENTO
const pedidoPopup = document.getElementById('pedidoPopup');
const fecharPopup = document.getElementById('fecharPopup');
const acompanharPedidoBtn = document.getElementById('acompanharPedidoBtn');
const pedidoEmAndamentoBtn = document.getElementById('pedidoEmAndamentoBtn');
const historicoPedidosBtn = document.getElementById('historicoPedidosBtn');

function verificarPedidoEmAndamento() {
    if (localStorage.getItem('pedidoEmAndamento') === 'true') {
        const pedidoData = JSON.parse(localStorage.getItem('ultimoPedido')) || {};
        document.getElementById('pedidoNumero').textContent = pedidoData.id || '12345';
        document.getElementById('pedidoPrevisao').textContent = pedidoData.previsao || '30-40 min';
        
        const enderecos = JSON.parse(localStorage.getItem('enderecosUsuario')) || [];
        const enderecoPrincipal = enderecos.find(e => e.principal) || enderecos[0];
        document.getElementById('pedidoEndereco').textContent = enderecoPrincipal ? 
            `${enderecoPrincipal.rua}, ${enderecoPrincipal.numero}` : 'Endereço não cadastrado';
        
        pedidoPopup.classList.add('show');
    }
}

pedidoEmAndamentoBtn?.addEventListener('click', () => {
    if (localStorage.getItem('pedidoEmAndamento') === 'true') {
        window.location.href = 'acompanhar-pedido.html';
    } else {
        mostrarMensagem('Você não tem nenhum pedido em andamento', '#C65D2E');
    }
    pedidosMenu?.classList.remove('show');
});

acompanharPedidoBtn?.addEventListener('click', () => {
    pedidoPopup.classList.remove('show');
    window.location.href = 'acompanhar-pedido.html';
});

fecharPopup?.addEventListener('click', () => {
    pedidoPopup.classList.remove('show');
});

window.addEventListener('click', (e) => {
    if (e.target === pedidoPopup) pedidoPopup.classList.remove('show');
});

historicoPedidosBtn?.addEventListener('click', () => {
    window.location.href = 'historico-pedidos.html';
});

// LOGOUT
document.getElementById('logoutBtn')?.addEventListener('click', () => {
    sessionStorage.removeItem('usuarioLogado');
    sessionStorage.removeItem('usuarioEmail');
    mostrarMensagem('Logout realizado! Até logo!', '#C65D2E');
    setTimeout(() => window.location.href = '../index.html', 1500);
});

// REDIRECIONAMENTOS DO MENU
document.querySelectorAll('.menu-item[href]').forEach(item => {
    item.addEventListener('click', (e) => {
        const href = item.getAttribute('href');
        if (href && href !== '#') {
            e.preventDefault();
            window.location.href = href;
        }
    });
});

// FUNÇÃO DE MENSAGEM
function mostrarMensagem(texto, cor) {
    const msg = document.createElement('div');
    msg.textContent = texto;
    msg.style.cssText = `
        position: fixed; bottom: 20px; left: 50%; transform: translateX(-50%);
        background-color: ${cor}; color: white; padding: 10px 20px;
        border-radius: 20px; font-size: 14px; font-family: Poppins, sans-serif;
        z-index: 9999;
    `;
    document.body.appendChild(msg);
    setTimeout(() => msg.remove(), 2500);
}

// Inicializar
verificarPedidoEmAndamento();