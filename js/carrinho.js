// VERIFICAÇÃO DE LOGIN
if (sessionStorage.getItem('usuarioLogado') !== 'true') {
    window.location.href = '../pages/login.html';
}

let carrinho = [];

// Mapeamento de imagens por ID
const imagensProdutos = {
    1: "acaraje.jpg", 2: "baiaoDeDois.jpg", 3: "carneSolcomMacaxeira.jpg", 4: "cuscuzNordestino.jpg",
    101: "suco-caju.jpg", 102: "refri-lata.jpg", 201: "farofa.jpg", 202: "queijo-coalho.jpg",
    301: "pudim.jpg", 302: "cartola.jpg"
};

function buscarImagem(id) {
    return imagensProdutos[id] || "placeholder.jpg";
}

// FUNÇÕES DO CARRINHO
function carregarCarrinho() {
    const saved = localStorage.getItem('carrinho');
    carrinho = saved ? JSON.parse(saved) : [];
    exibirCarrinho();
}

function salvarCarrinho() {
    localStorage.setItem('carrinho', JSON.stringify(carrinho));
}

function exibirCarrinho() {
    const lista = document.getElementById('carrinhoLista');
    const resumo = document.getElementById('carrinhoResumo');
    const botoes = document.getElementById('carrinhoBotoes');
    
    if (carrinho.length === 0) {
        lista.innerHTML = `
            <div class="carrinho-vazio">
                <span>🛒</span>
                <p>Seu carrinho está vazio</p>
                <small>Adicione itens no cardápio</small>
            </div>
        `;
        if (resumo) resumo.style.display = 'none';
        if (botoes) botoes.style.display = 'none';
        return;
    }
    
    if (resumo) resumo.style.display = 'block';
    if (botoes) botoes.style.display = 'flex';
    
    let subtotal = 0;
    let itemsHtml = '';
    
    carrinho.forEach((item, index) => {
        const itemTotal = item.preco * item.quantidade;
        subtotal += itemTotal;
        const imagem = buscarImagem(item.id);
        
        itemsHtml += `
            <div class="carrinho-item">
                <img src="../assets/image/pratos/${imagem}" class="carrinho-item-img" onerror="this.src='../assets/image/pratos/placeholder.jpg'">
                <div class="carrinho-item-info">
                    <div class="carrinho-item-nome">${item.nome}</div>
                    ${item.observacao ? `<div class="carrinho-item-obs">📝 ${item.observacao}</div>` : ''}
                    <div class="carrinho-item-preco">R$ ${item.preco.toFixed(2)}</div>
                    <div class="carrinho-item-quantidade">
                        <button onclick="alterarQuantidade(${index}, -1)">-</button>
                        <span>${item.quantidade}</span>
                        <button onclick="alterarQuantidade(${index}, 1)">+</button>
                    </div>
                </div>
                <button class="btn-remover" onclick="removerItem(${index})">🗑️</button>
            </div>
        `;
    });
    
    lista.innerHTML = itemsHtml;
    
    const total = subtotal + 5.00;
    document.getElementById('subtotal').innerHTML = `R$ ${subtotal.toFixed(2)}`;
    document.getElementById('taxaEntrega').innerHTML = `R$ 5,00`;
    document.getElementById('totalCarrinho').innerHTML = `R$ ${total.toFixed(2)}`;
}

function alterarQuantidade(index, delta) {
    if (!carrinho[index]) return;
    
    carrinho[index].quantidade += delta;
    
    if (carrinho[index].quantidade <= 0) {
        carrinho.splice(index, 1);
    }
    
    salvarCarrinho();
    exibirCarrinho();
}

function removerItem(index) {
    carrinho.splice(index, 1);
    salvarCarrinho();
    exibirCarrinho();
    mostrarMsg('Item removido!');
}

function irParaFinalizar() {
    if (carrinho.length === 0) {
        mostrarMsg('Carrinho vazio! Adicione itens primeiro.');
        return;
    }
    window.location.href = 'finalizar-pedido.html';
}

function mostrarMsg(texto) {
    const msg = document.createElement('div');
    msg.className = 'mensagem';
    msg.innerHTML = texto;
    document.body.appendChild(msg);
    setTimeout(() => msg.remove(), 2000);
}

// EVENTOS E INICIALIZAÇÃO
document.getElementById('finalizarPedido')?.addEventListener('click', irParaFinalizar);

window.alterarQuantidade = alterarQuantidade;
window.removerItem = removerItem;

carregarCarrinho();