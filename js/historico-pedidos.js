// VERIFICAÇÃO DE LOGIN
if (sessionStorage.getItem('usuarioLogado') !== 'true') {
    window.location.href = '../pages/login.html';
}

const usuarioEmail = sessionStorage.getItem('usuarioEmail');
let filtroAtual = 'todos';

// FUNÇÕES PRINCIPAIS
function carregarPedidos() {
    const todosPedidos = JSON.parse(localStorage.getItem('pedidos')) || [];
    const meusPedidos = todosPedidos.filter(p => p.usuario === usuarioEmail);
    meusPedidos.sort((a, b) => new Date(b.data) - new Date(a.data));
    exibirPedidos(meusPedidos);
}

function exibirPedidos(pedidos) {
    const lista = document.getElementById('pedidosLista');
    
    let pedidosFiltrados = pedidos;
    if (filtroAtual === 'entregue') {
        pedidosFiltrados = pedidos.filter(p => p.status === 'entregue');
    } else if (filtroAtual === 'cancelado') {
        pedidosFiltrados = pedidos.filter(p => p.status === 'cancelado');
    }
    
    if (pedidosFiltrados.length === 0) {
        lista.innerHTML = '<div class="pedido-vazio">Nenhum pedido encontrado</div>';
        return;
    }
    
    lista.innerHTML = pedidosFiltrados.map(pedido => {
        let statusClass, statusText, acaoBotao = '';
        
        if (pedido.status === 'entregue') {
            statusClass = 'status-entregue';
            statusText = '✅ Entregue';
        } else if (pedido.status === 'cancelado') {
            statusClass = 'status-cancelado';
            statusText = '❌ Cancelado';
        } else {
            statusClass = 'status-preparo';
            statusText = '🔄 Em andamento';
            acaoBotao = `<button class="btn-acompanhar" onclick="acompanharPedido(${pedido.id})">🚚 Acompanhar</button>`;
        }
        
        return `
            <div class="pedido-card">
                <div class="pedido-header">
                    <span class="pedido-id">Pedido #${pedido.id}</span>
                    <span class="pedido-status ${statusClass}">${statusText}</span>
                </div>
                <div class="pedido-data">📅 ${pedido.data}</div>
                <div class="pedido-itens">${pedido.itens.map(item => `${item.nome} x${item.quantidade}`).join('<br>')}</div>
                <div class="pedido-total">Total: R$ ${pedido.total.toFixed(2)}</div>
                ${acaoBotao}
            </div>
        `;
    }).join('');
}

function acompanharPedido(id) {
    const todosPedidos = JSON.parse(localStorage.getItem('pedidos')) || [];
    const pedido = todosPedidos.find(p => p.id === id);
    
    if (pedido) {
        localStorage.setItem('ultimoPedido', JSON.stringify(pedido));
        localStorage.setItem('pedidoEmAndamento', pedido.status !== 'entregue' ? 'true' : 'false');
        window.location.href = 'acompanhar-pedido.html';
    } else {
        mostrarMensagem('Pedido não encontrado');
    }
}

function mostrarMensagem(texto) {
    const msg = document.createElement('div');
    msg.className = 'mensagem';
    msg.innerHTML = texto;
    document.body.appendChild(msg);
    setTimeout(() => msg.remove(), 2000);
}

// FILTROS
document.querySelectorAll('.filtro-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        document.querySelectorAll('.filtro-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        filtroAtual = btn.getAttribute('data-filtro');
        carregarPedidos();
    });
});

// INICIALIZAR
carregarPedidos();
window.acompanharPedido = acompanharPedido;