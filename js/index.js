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
            { id: 5, nome: "Combo Paulista", preco: 29.90, descricao: "Prato + Refrigerante", badge: "🔥 Oferta" },
            { id: 6, nome: "Carne de Sol", preco: 26.32, descricao: "20% de desconto", badge: "⭐ Destaque" }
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
            { id: 5, nome: "Combo Carioca", preco: 32.90, descricao: "Prato + Sobremesa", badge: "🔥 Oferta" },
            { id: 6, nome: "Cuscuz + Refri", preco: 22.90, descricao: "Cuscuz + Refrigerante", badge: "⭐ Destaque" }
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
            { id: 5, nome: "Moqueca + 2 Refris", preco: 49.90, descricao: "Moqueca para 2 pessoas", badge: "🔥 Oferta" },
            { id: 6, nome: "Acarajé Duplo", preco: 19.90, descricao: "2 Acarajés por preço de 1", badge: "⭐ Destaque" }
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
            { id: 5, nome: "Caldeirada + 1 Refri", preco: 44.90, descricao: "Para 2 pessoas", badge: "🔥 Oferta" },
            { id: 6, nome: "Frete Grátis", preco: 0, descricao: "Acima de R$ 40", badge: "⭐ Destaque" }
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
            { id: 5, nome: "Peixada + 2 Refris", preco: 49.90, descricao: "Serve 2 pessoas", badge: "🔥 Oferta" },
            { id: 6, nome: "Combo Baião + Refri", preco: 29.90, descricao: "Baião + Refrigerante", badge: "⭐ Destaque" }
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
            { id: 5, nome: "Combo Mineiro", preco: 31.90, descricao: "Prato + Cerveja", badge: "🔥 Oferta" },
            { id: 6, nome: "Carne de Sol", preco: 28.90, descricao: "Com acompanhamento especial", badge: "⭐ Destaque" }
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
            { id: 5, nome: "Combo Gaúcho", preco: 30.90, descricao: "Prato + Chopp", badge: "🔥 Oferta" },
            { id: 6, nome: "Frete Grátis", preco: 0, descricao: "Acima de R$ 35", badge: "⭐ Destaque" }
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
            { id: 5, nome: "Combo Brasília", preco: 32.90, descricao: "Prato + Sobremesa", badge: "🔥 Oferta" },
            { id: 6, nome: "Frete Grátis", preco: 0, descricao: "Acima de R$ 45", badge: "⭐ Destaque" }
        ]
    }
};

const unidadePadrao = "São Paulo - SP";

// FUNÇÕES DO CARDÁPIO
function carregarCardapioPorUnidade(unidade) {
    const cardapio = cardapiosPorUnidade[unidade];
    if (!cardapio) return;
    
    // Atualizar pratos
    const gridCardapio = document.getElementById('gridCardapio');
    if (gridCardapio) {
        gridCardapio.innerHTML = cardapio.pratos.map(prato => `
            <article class="card-prato" data-id="${prato.id}" data-nome="${prato.nome}" data-preco="${prato.preco}">
                <img src="assets/image/pratos/${prato.imagem}" alt="${prato.nome}">
                <h3>${prato.nome}</h3>
                <p class="descricao">${prato.descricao}</p>
                <p class="preco">R$ ${prato.preco.toFixed(2)}</p>
                <button class="btn-pedir">Pedir</button>
            </article>
        `).join('');
        atribuirEventosPedido();
    }
    
    // Atualizar promoções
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
    
    mostrarMensagem(`📍 Cardápio da unidade: ${unidade}`, '#4E7A4A');
}

function handlePedidoClick(e) {
    const card = e.target.closest('.card-prato');
    if (!card) return;
    
    if (verificarLogin()) {
        mostrarMensagem("✅ Faça login para adicionar ao carrinho!", '#E9A03B');
        window.location.href = "pages/login.html";
    } else {
        mostrarMensagem("⚠️ Você precisa fazer login para fazer um pedido!", '#C65D2E');
        redirecionarLogin();
    }
}

function handlePromoClick(e) {
    const card = e.target.closest('.card-promocao');
    if (!card) return;
    
    if (verificarLogin()) {
        mostrarMensagem("✅ Faça login para adicionar ao carrinho!", '#E9A03B');
        window.location.href = "pages/login.html";
    } else {
        mostrarMensagem("⚠️ Você precisa fazer login para fazer um pedido!", '#C65D2E');
        redirecionarLogin();
    }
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
const select = document.getElementById("localizacaoSelect");
const unidadeSalva = localStorage.getItem("unidadeSelecionada");

if (unidadeSalva && cardapiosPorUnidade[unidadeSalva]) {
    select.value = unidadeSalva;
    carregarCardapioPorUnidade(unidadeSalva);
} else {
    select.value = unidadePadrao;
    carregarCardapioPorUnidade(unidadePadrao);
}

select.addEventListener("change", () => {
    const unidade = select.value;
    if (unidade && cardapiosPorUnidade[unidade]) {
        localStorage.setItem("unidadeSelecionada", unidade);
        carregarCardapioPorUnidade(unidade);
    }
});

// FUNÇÕES AUXILIARES
function verificarLogin() {
    return sessionStorage.getItem("usuarioLogado") !== "true";
}

function redirecionarLogin() {
    setTimeout(() => {
        window.location.href = "pages/login.html";
    }, 1500);
}

function mostrarMensagem(texto, cor) {
    const msg = document.createElement("div");
    msg.innerHTML = texto;
    msg.style.cssText = `
        position: fixed; bottom: 20px; left: 50%; transform: translateX(-50%);
        background-color: ${cor}; color: white; padding: 10px 20px;
        border-radius: 10px; font-family: Poppins, sans-serif; font-size: 14px;
        z-index: 1000; text-align: center; box-shadow: 0 2px 10px rgba(0,0,0,0.2);
    `;
    document.body.appendChild(msg);
    setTimeout(() => {
        msg.style.opacity = "0";
        msg.style.transition = "opacity 0.5s";
        setTimeout(() => msg.remove(), 500);
    }, 2500);
}

// LOGIN/LOGOUT (se já estiver logado)
if (verificarLogin() === false) {
    const usuarioEmail = sessionStorage.getItem("usuarioEmail");
    const nomeUsuario = usuarioEmail ? usuarioEmail.split('@')[0] : "Cliente";
    
    const loginBtn = document.querySelector(".login-btn");
    if (loginBtn) {
        loginBtn.innerHTML = `<span>👤</span> ${nomeUsuario}`;
        loginBtn.href = "#";
        loginBtn.style.backgroundColor = "#4E7A4A";
        
        loginBtn.addEventListener("click", (e) => {
            e.preventDefault();
            sessionStorage.removeItem("usuarioLogado");
            sessionStorage.removeItem("usuarioEmail");
            mostrarMensagem("🔓 Logout realizado!", "#4E7A4A");
            setTimeout(() => window.location.reload(), 1500);
        });
    }
}