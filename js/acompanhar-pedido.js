// VERIFICAÇÃO DE LOGIN
if (sessionStorage.getItem('usuarioLogado') !== 'true') {
    window.location.href = '../pages/login.html';
}

let pedidoAtual = null;

// FUNÇÕES PRINCIPAIS
function carregarPedido() {
    const pedidoEmAndamento = localStorage.getItem('pedidoEmAndamento');
    
    if (pedidoEmAndamento === 'true') {
        const pedidoSalvo = localStorage.getItem('ultimoPedido');
        if (pedidoSalvo) {
            pedidoAtual = JSON.parse(pedidoSalvo);
            exibirPedido();
        } else {
            mostrarMensagem('Nenhum pedido em andamento encontrado');
            redirecionarHome();
        }
    } else {
        mostrarMensagem('Você não tem nenhum pedido em andamento');
        redirecionarHome();
    }
}

function redirecionarHome() {
    setTimeout(() => window.location.href = 'home.html', 2000);
}

function exibirPedido() {
    if (!pedidoAtual) return;
    
    document.getElementById('pedidoNumero').textContent = pedidoAtual.id;
    atualizarStatus(pedidoAtual.status);
    document.getElementById('previsaoEntrega').textContent = getPrevisaoEntrega();
    
    if (pedidoAtual.endereco) {
        document.getElementById('enderecoEntrega').textContent = pedidoAtual.endereco;
    } else {
        document.getElementById('enderecoCard').style.display = 'none';
    }
    
    exibirResumoItens();
    document.getElementById('totalPedido').textContent = `R$ ${pedidoAtual.total.toFixed(2)}`;
}

function atualizarStatus(status) {
    const steps = document.querySelectorAll('.status-step');
    steps.forEach(step => step.classList.remove('active'));
    
    if (status === 'confirmado' || status === 'em_andamento') {
        steps[0].classList.add('active');
    } else if (status === 'preparo') {
        steps[0].classList.add('active');
        steps[1].classList.add('active');
    } else if (status === 'entrega') {
        steps[0].classList.add('active');
        steps[1].classList.add('active');
        steps[2].classList.add('active');
    } else if (status === 'entregue') {
        steps.forEach(step => step.classList.add('active'));
    } else {
        steps[0].classList.add('active');
    }
}

function getPrevisaoEntrega() {
    const status = pedidoAtual.status;
    if (status === 'confirmado') return '30-40 minutos';
    if (status === 'preparo') return '15-20 minutos';
    if (status === 'entrega') return '5-10 minutos';
    if (status === 'entregue') return 'Pedido entregue!';
    return '30-40 minutos';
}

function exibirResumoItens() {
    const container = document.getElementById('resumoItens');
    
    if (!pedidoAtual.itens || pedidoAtual.itens.length === 0) {
        container.innerHTML = '<div class="resumo-item">Nenhum item encontrado</div>';
        return;
    }
    
    container.innerHTML = pedidoAtual.itens.map(item => `
        <div class="resumo-item">
            <div>
                <div class="resumo-item-nome">${item.nome} x${item.quantidade}</div>
                ${item.observacao ? `<div class="resumo-item-obs">📝 ${item.observacao}</div>` : ''}
            </div>
            <div class="resumo-item-preco">R$ ${(item.preco * item.quantidade).toFixed(2)}</div>
        </div>
    `).join('');
}

function mostrarMensagem(texto) {
    const msg = document.createElement('div');
    msg.className = 'mensagem';
    msg.innerHTML = texto;
    document.body.appendChild(msg);
    setTimeout(() => msg.remove(), 2500);
}

// SIMULAÇÃO DE ATUALIZAÇÃO (opcional)
function simularAtualizacaoStatus() {
    if (!pedidoAtual || pedidoAtual.status === 'entregue') return;
    
    const interval = setInterval(() => {
        if (!pedidoAtual) {
            clearInterval(interval);
            return;
        }
        
        let novoStatus = null;
        if (pedidoAtual.status === 'confirmado') novoStatus = 'preparo';
        else if (pedidoAtual.status === 'preparo') novoStatus = 'entrega';
        else if (pedidoAtual.status === 'entrega') novoStatus = 'entregue';
        else clearInterval(interval);
        
        if (novoStatus) {
            pedidoAtual.status = novoStatus;
            localStorage.setItem('ultimoPedido', JSON.stringify(pedidoAtual));
            atualizarStatus(novoStatus);
            document.getElementById('previsaoEntrega').textContent = getPrevisaoEntrega();
            mostrarMensagem(`Status atualizado: ${getStatusTexto(novoStatus)}`);
            
            if (novoStatus === 'entregue') {
                localStorage.setItem('pedidoEmAndamento', 'false');
                clearInterval(interval);
            }
        }
    }, 30000);
}

function getStatusTexto(status) {
    const textos = {
        'confirmado': 'Pedido confirmado',
        'preparo': 'Em preparo',
        'entrega': 'Saiu para entrega',
        'entregue': 'Entregue'
    };
    return textos[status] || status;
}

// INICIALIZAR
carregarPedido();
simularAtualizacaoStatus(); // Descomente para testar