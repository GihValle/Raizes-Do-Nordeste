// VERIFICAÇÃO DE LOGIN
if (sessionStorage.getItem('usuarioLogado') !== 'true') {
    window.location.href = '../pages/login.html';
}

const usuarioEmail = sessionStorage.getItem('usuarioEmail');
const usuarioId = usuarioEmail ? usuarioEmail.replace(/[^a-zA-Z0-9]/g, '') : 'default';

// Chaves do localStorage
const PONTOS_KEY = `fidelidade_pontos_${usuarioId}`;
const HISTORICO_KEY = `fidelidade_historico_${usuarioId}`;
const RECOMPENSAS_RESGATADAS_KEY = `fidelidade_resgatadas_${usuarioId}`;

let pontosAtuais = 0;
let historico = [];
let recompensasResgatadas = [];

// Recompensas disponíveis
const recompensasDisponiveis = [
    { id: 1, nome: "🍽️ Prato Grátis", descricao: "Escolha qualquer prato do cardápio gratuitamente", custo: 100, icone: "🍽️", badge: "Mais popular" },
    { id: 2, nome: "🥤 Bebida Grátis", descricao: "Refrigerante ou suco grátis no seu próximo pedido", custo: 50, icone: "🥤", badge: "" },
    { id: 3, nome: "🎂 Bolo de Aniversário", descricao: "Ganhe um bolo especial no seu aniversário", custo: 80, icone: "🎂", badge: "" },
    { id: 4, nome: "💰 R$ 20 de desconto", descricao: "R$ 20 de desconto no próximo pedido", custo: 120, icone: "💰", badge: "Melhor custo-benefício" },
    { id: 5, nome: "🚚 Frete Grátis", descricao: "Frete grátis para qualquer endereço", custo: 70, icone: "🚚", badge: "" },
    { id: 6, nome: "⭐ Combo Especial", descricao: "Combo especial com prato + sobremesa + bebida", custo: 200, icone: "⭐", badge: "Exclusivo" }
];

const niveis = [
    { nome: "🌱 Iniciante", pontosMinimo: 0 },
    { nome: "🌟 Bronze", pontosMinimo: 200 },
    { nome: "⭐ Prata", pontosMinimo: 500 },
    { nome: "💎 Ouro", pontosMinimo: 1000 },
    { nome: "👑 Diamante", pontosMinimo: 2000 }
];

let recompensaSelecionada = null;

// FUNÇÕES PRINCIPAIS
function carregarDados() {
    const pontosSalvos = localStorage.getItem(PONTOS_KEY);
    pontosAtuais = pontosSalvos ? parseInt(pontosSalvos) : 50;
    
    const historicoSalvo = localStorage.getItem(HISTORICO_KEY);
    historico = historicoSalvo ? JSON.parse(historicoSalvo) : [];
    
    const resgatadasSalvas = localStorage.getItem(RECOMPENSAS_RESGATADAS_KEY);
    recompensasResgatadas = resgatadasSalvas ? JSON.parse(resgatadasSalvas) : [];
    
    if (!pontosSalvos) adicionarHistorico(50, 'Bônus de boas-vindas', 'ganho');
    
    atualizarInterface();
}

function salvarPontos() {
    localStorage.setItem(PONTOS_KEY, pontosAtuais);
}

function salvarHistorico() {
    localStorage.setItem(HISTORICO_KEY, JSON.stringify(historico));
}

function salvarRecompensasResgatadas() {
    localStorage.setItem(RECOMPENSAS_RESGATADAS_KEY, JSON.stringify(recompensasResgatadas));
}

function adicionarHistorico(pontos, descricao, tipo) {
    historico.unshift({
        id: Date.now(),
        pontos: pontos,
        descricao: descricao,
        tipo: tipo,
        data: new Date().toLocaleString()
    });
    salvarHistorico();
}

function atualizarInterface() {
    document.getElementById('pontosAtuais').textContent = pontosAtuais;
    
    const nivel = getNivelAtual();
    document.getElementById('nivelAtual').textContent = nivel.nome;
    
    const proximoNivel = getProximoNivel();
    if (proximoNivel) {
        const pontosProximo = Math.max(0, proximoNivel.pontosMinimo - pontosAtuais);
        document.getElementById('pontosProximoNivel').textContent = pontosProximo;
        const percentual = Math.min(100, (pontosAtuais / proximoNivel.pontosMinimo) * 100);
        document.getElementById('progressoFill').style.width = `${percentual}%`;
    } else {
        document.getElementById('progressoFill').style.width = '100%';
        document.getElementById('pontosProximoNivel').textContent = 0;
    }
    
    atualizarRecompensas();
    atualizarHistorico();
}

function getNivelAtual() {
    for (let i = niveis.length - 1; i >= 0; i--) {
        if (pontosAtuais >= niveis[i].pontosMinimo) return niveis[i];
    }
    return niveis[0];
}

function getProximoNivel() {
    return niveis.find(n => pontosAtuais < n.pontosMinimo) || null;
}

function atualizarRecompensas() {
    const grid = document.getElementById('recompensasGrid');
    grid.innerHTML = recompensasDisponiveis.map(recompensa => {
        const jaResgatou = recompensasResgatadas.some(r => r.id === recompensa.id);
        const disponivel = pontosAtuais >= recompensa.custo && !jaResgatou;
        
        return `
            <div class="recompensa-card ${disponivel ? 'disponivel' : 'indisponivel'}">
                <div class="recompensa-header">
                    <span class="recompensa-icon">${recompensa.icone}</span>
                    <span class="recompensa-pontos">${recompensa.custo} pts</span>
                </div>
                <div class="recompensa-titulo">${recompensa.nome}</div>
                <div class="recompensa-descricao">${recompensa.descricao}</div>
                ${recompensa.badge ? `<span class="recompensa-badge">${recompensa.badge}</span>` : ''}
                ${jaResgatou ? '<button class="btn-resgatar-card" disabled>✅ Já resgatado</button>' : 
                  (disponivel ? `<button class="btn-resgatar-card" onclick="abrirModalResgate(${recompensa.id})">🎁 Resgatar</button>` :
                   `<button class="btn-resgatar-card" disabled>🔒 Faltam ${recompensa.custo - pontosAtuais} pts</button>`)}
            </div>
        `;
    }).join('');
}

function atualizarHistorico() {
    const lista = document.getElementById('historicoLista');
    
    if (historico.length === 0) {
        lista.innerHTML = '<div class="historico-vazio">Nenhum registro de pontos ainda</div>';
        return;
    }
    
    lista.innerHTML = historico.slice(0, 20).map(item => `
        <div class="historico-item">
            <div class="historico-info">
                <span class="historico-descricao">${item.descricao}</span>
                <span class="historico-data">${item.data}</span>
            </div>
            <div class="historico-pontos ${item.tipo === 'ganho' ? 'ganho' : 'gasto'}">
                ${item.tipo === 'ganho' ? '+' : '-'} ${item.pontos} pts
            </div>
        </div>
    `).join('');
}

// FUNÇÕES DO MODAL
function abrirModalResgate(recompensaId) {
    recompensaSelecionada = recompensasDisponiveis.find(r => r.id === recompensaId);
    if (!recompensaSelecionada) return;
    
    document.getElementById('recompensaInfo').innerHTML = `
        <div class="recompensa-icon">${recompensaSelecionada.icone}</div>
        <div class="recompensa-nome">${recompensaSelecionada.nome}</div>
        <div class="recompensa-custo">Custo: ${recompensaSelecionada.custo} pontos</div>
        <div class="recompensa-desc">${recompensaSelecionada.descricao}</div>
    `;
    document.getElementById('modalResgate').classList.add('show');
}

function fecharModal() {
    document.getElementById('modalResgate').classList.remove('show');
    recompensaSelecionada = null;
}

function confirmarResgate() {
    if (!recompensaSelecionada) return;
    
    if (pontosAtuais >= recompensaSelecionada.custo) {
        pontosAtuais -= recompensaSelecionada.custo;
        salvarPontos();
        adicionarHistorico(recompensaSelecionada.custo, `Resgate: ${recompensaSelecionada.nome}`, 'gasto');
        recompensasResgatadas.push({
            id: recompensaSelecionada.id,
            nome: recompensaSelecionada.nome,
            data: new Date().toLocaleString()
        });
        salvarRecompensasResgatadas();
        atualizarInterface();
        mostrarMensagem(`🎉 Parabéns! Você resgatou ${recompensaSelecionada.nome}!`, 'sucesso');
        fecharModal();
    } else {
        mostrarMensagem('Pontos insuficientes para resgatar esta recompensa!', 'erro');
    }
}

function mostrarMensagem(texto, tipo) {
    const msg = document.createElement('div');
    msg.className = `mensagem ${tipo}`;
    msg.textContent = texto;
    document.body.appendChild(msg);
    setTimeout(() => msg.remove(), 3000);
}

// EVENTOS
document.getElementById('fecharModal')?.addEventListener('click', fecharModal);
document.getElementById('cancelarResgate')?.addEventListener('click', fecharModal);
document.getElementById('confirmarResgate')?.addEventListener('click', confirmarResgate);

window.addEventListener('click', (e) => {
    if (e.target === document.getElementById('modalResgate')) fecharModal();
});

// FUNÇÃO GLOBAL PARA ADICIONAR PONTOS
window.adicionarPontosPedido = function(valorTotal) {
    const pontosGanhos = Math.floor(valorTotal);
    if (pontosGanhos > 0) {
        pontosAtuais += pontosGanhos;
        salvarPontos();
        adicionarHistorico(pontosGanhos, `Pedido de R$ ${valorTotal.toFixed(2)}`, 'ganho');
        atualizarInterface();
        mostrarMensagem(`✨ Você ganhou ${pontosGanhos} pontos!`, 'sucesso');
    }
};

// INICIALIZAR
carregarDados();
window.abrirModalResgate = abrirModalResgate;