// VERIFICAÇÃO DE LOGIN
if (sessionStorage.getItem('usuarioLogado') !== 'true') {
    window.location.href = '../pages/login.html';
}

// VARIÁVEIS
let carrinho = [];
let subtotal = 0;
let taxaEntrega = 5.00;
let desconto = 0;
let cupomAplicado = null;
let tipoEntrega = 'entrega';

// Cupons disponíveis
const cupons = {
    'BEMVINDO10': { tipo: 'percentual', valor: 10, descricao: '10% de desconto' },
    'FRETEGRATIS': { tipo: 'fixo', valor: 5, descricao: 'Frete grátis' },
    'NORDESTE20': { tipo: 'percentual', valor: 20, descricao: '20% de desconto' }
};

// FUNÇÕES PRINCIPAIS
function carregarCarrinho() {
    const saved = localStorage.getItem('carrinho');
    carrinho = saved ? JSON.parse(saved) : [];
    
    if (carrinho.length === 0) {
        window.location.href = 'carrinho.html';
    }
    
    exibirItens();
    carregarEnderecos();
    calcularTotal();
}

function exibirItens() {
    const container = document.getElementById('itensLista');
    subtotal = 0;
    
    container.innerHTML = carrinho.map(item => {
        const itemTotal = item.preco * item.quantidade;
        subtotal += itemTotal;
        return `
            <div class="item-pedido">
                <div>
                    <div class="item-nome">${item.nome}</div>
                    ${item.observacao ? `<div class="item-obs">📝 ${item.observacao}</div>` : ''}
                </div>
                <div class="item-quantidade">x${item.quantidade}</div>
                <div class="item-preco">R$ ${itemTotal.toFixed(2)}</div>
            </div>
        `;
    }).join('');
    
    document.getElementById('subtotalValor').innerHTML = `R$ ${subtotal.toFixed(2)}`;
    document.getElementById('resumoSubtotal').innerHTML = `R$ ${subtotal.toFixed(2)}`;
}

function carregarEnderecos() {
    const enderecos = JSON.parse(localStorage.getItem('enderecosUsuario')) || [];
    const select = document.getElementById('enderecoSelect');
    
    if (enderecos.length === 0) {
        select.innerHTML = '<option value="">Nenhum endereço cadastrado</option>';
    } else {
        select.innerHTML = '<option value="">Selecione um endereço</option>' + 
            enderecos.map(e => `<option value="${e.id}" ${e.principal ? 'selected' : ''}>${e.nome}: ${e.rua}, ${e.numero} - ${e.cidade}</option>`).join('');
    }
}

function calcularTotal() {
    let total = subtotal;
    
    if (cupomAplicado) {
        if (cupomAplicado.tipo === 'percentual') {
            total = total * (1 - cupomAplicado.valor / 100);
            desconto = subtotal * (cupomAplicado.valor / 100);
        } else {
            desconto = cupomAplicado.valor;
            total = total - desconto;
        }
    } else {
        desconto = 0;
    }
    
    const entregaValor = tipoEntrega === 'entrega' ? taxaEntrega : 0;
    const totalFinal = total + entregaValor;
    
    document.getElementById('resumoTaxa').innerHTML = tipoEntrega === 'entrega' ? 'R$ 5,00' : 'R$ 0,00';
    document.getElementById('descontoValor').innerHTML = desconto > 0 ? `- R$ ${desconto.toFixed(2)}` : '- R$ 0,00';
    document.getElementById('cupomLinha').style.display = desconto > 0 ? 'flex' : 'none';
    document.getElementById('totalFinal').innerHTML = `R$ ${totalFinal.toFixed(2)}`;
}

// FUNÇÕES DE INTERAÇÃO
function aplicarCupom() {
    const input = document.getElementById('cupomInput');
    const codigo = input.value.trim().toUpperCase();
    const msgDiv = document.getElementById('cupomMensagem');
    
    if (!codigo) {
        msgDiv.innerHTML = 'Digite um código de cupom';
        msgDiv.className = 'cupom-mensagem erro';
        return;
    }
    
    if (cupons[codigo]) {
        cupomAplicado = cupons[codigo];
        msgDiv.innerHTML = `✅ Cupom aplicado! ${cupomAplicado.descricao}`;
        msgDiv.className = 'cupom-mensagem sucesso';
        input.disabled = true;
        document.getElementById('aplicarCupomBtn').disabled = true;
        calcularTotal();
    } else {
        msgDiv.innerHTML = '❌ Cupom inválido ou expirado';
        msgDiv.className = 'cupom-mensagem erro';
    }
}

function toggleEndereco() {
    const entregaSelecionada = document.querySelector('input[name="tipoEntrega"]:checked').value;
    tipoEntrega = entregaSelecionada;
    const enderecoDiv = document.getElementById('enderecoDiv');
    
    if (entregaSelecionada === 'entrega') {
        enderecoDiv.style.display = 'block';
        taxaEntrega = 5.00;
    } else {
        enderecoDiv.style.display = 'none';
        taxaEntrega = 0;
    }
    
    calcularTotal();
}

function toggleCpf() {
    const checkbox = document.getElementById('cpfCheckbox');
    const cpfDiv = document.getElementById('cpfInputDiv');
    cpfDiv.style.display = checkbox.checked ? 'block' : 'none';
}

function confirmarPedido() {
    const tipo = document.querySelector('input[name="tipoEntrega"]:checked').value;
    
    // Validar endereço
    if (tipo === 'entrega') {
        const enderecoSelect = document.getElementById('enderecoSelect');
        if (!enderecoSelect.value) {
            mostrarMsg('Selecione um endereço de entrega!', 'erro');
            return;
        }
    }
    
    // Validar CPF
    const incluirCpf = document.getElementById('cpfCheckbox').checked;
    let cpfNumero = '';
    if (incluirCpf) {
        cpfNumero = document.getElementById('cpfInput').value.trim();
        if (!cpfNumero) {
            mostrarMsg('Digite seu CPF/CNPJ para nota fiscal!', 'erro');
            return;
        }
    }
    
    // Buscar endereço
    const enderecos = JSON.parse(localStorage.getItem('enderecosUsuario')) || [];
    const enderecoSelecionado = enderecos.find(e => e.id == document.getElementById('enderecoSelect').value);
    
    // Calcular valores
    let total = subtotal;
    if (cupomAplicado) {
        total = cupomAplicado.tipo === 'percentual' 
            ? total * (1 - cupomAplicado.valor / 100)
            : total - cupomAplicado.valor;
    }
    const entregaValor = tipo === 'entrega' ? 5.00 : 0;
    const totalFinal = total + entregaValor;
    
    // Criar pedido
    const pedido = {
        id: Date.now(),
        data: new Date().toLocaleString(),
        itens: carrinho,
        subtotal: subtotal,
        desconto: desconto,
        taxaEntrega: entregaValor,
        total: totalFinal,
        tipoEntrega: tipo,
        endereco: tipo === 'entrega' && enderecoSelecionado 
            ? `${enderecoSelecionado.rua}, ${enderecoSelecionado.numero} - ${enderecoSelecionado.cidade}` 
            : 'Retirada na loja',
        cupom: cupomAplicado?.descricao || null,
        notaFiscal: incluirCpf ? cpfNumero : null,
        usuario: sessionStorage.getItem('usuarioEmail'),
        status: 'em_andamento'
    };
    
    // Salvar
    let pedidos = JSON.parse(localStorage.getItem('pedidos')) || [];
    pedidos.unshift(pedido);
    localStorage.setItem('pedidos', JSON.stringify(pedidos));
    localStorage.setItem('pedidoEmAndamento', 'true');
    localStorage.setItem('ultimoPedido', JSON.stringify(pedido));
    localStorage.removeItem('carrinho');
    
    mostrarMsg('Pedido confirmado! Redirecionando...', 'sucesso');
    
    setTimeout(() => {
        alert(`🔐 Pagamento externo\n\nTotal: R$ ${totalFinal.toFixed(2)}`);
        window.location.href = 'acompanhar-pedido.html';
    }, 2000);
}

function mostrarMsg(texto, tipo) {
    const msg = document.createElement('div');
    msg.className = 'mensagem';
    msg.innerHTML = texto;
    document.body.appendChild(msg);
    setTimeout(() => msg.remove(), 2500);
}

// EVENTOS
document.querySelectorAll('input[name="tipoEntrega"]').forEach(radio => {
    radio.addEventListener('change', toggleEndereco);
});

document.getElementById('aplicarCupomBtn').addEventListener('click', aplicarCupom);
document.getElementById('cpfCheckbox').addEventListener('change', toggleCpf);
document.getElementById('confirmarPedidoBtn').addEventListener('click', confirmarPedido);

// INICIALIZAR
carregarCarrinho();
toggleEndereco();