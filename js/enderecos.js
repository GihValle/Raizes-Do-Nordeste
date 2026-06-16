// VERIFICAÇÃO DE LOGIN
if (sessionStorage.getItem('usuarioLogado') !== 'true') {
    window.location.href = '../pages/login.html';
}

let enderecos = [];
let enderecoEditandoId = null;
let enderecoDeletandoId = null;

// Elementos DOM
const enderecosLista = document.getElementById('enderecosLista');
const modalEndereco = document.getElementById('modalEndereco');
const modalDeletar = document.getElementById('modalDeletar');
const formEndereco = document.getElementById('formEndereco');
const modalTitulo = document.getElementById('modalTitulo');
const enderecoDeletarNome = document.getElementById('enderecoDeletarNome');

// FUNÇÕES PRINCIPAIS
function carregarEnderecos() {
    const saved = localStorage.getItem('enderecosUsuario');
    if (saved) {
        enderecos = JSON.parse(saved);
    } else {
        enderecos = [{
            id: Date.now(),
            nome: 'Casa',
            cep: '01234-567',
            rua: 'Rua das Flores',
            numero: '123',
            complemento: 'Casa 1',
            bairro: 'Centro',
            cidade: 'São Paulo',
            estado: 'SP',
            principal: true
        }];
        salvarEnderecos();
    }
    exibirEnderecos();
}

function salvarEnderecos() {
    localStorage.setItem('enderecosUsuario', JSON.stringify(enderecos));
}

function exibirEnderecos() {
    if (enderecos.length === 0) {
        enderecosLista.innerHTML = `
            <div class="endereco-vazio">
                <p>📭 Você ainda não tem endereços salvos</p>
                <p>Clique em "Adicionar novo endereço" para começar</p>
            </div>
        `;
        return;
    }
    
    enderecosLista.innerHTML = enderecos.map(endereco => `
        <div class="endereco-card ${endereco.principal ? 'principal' : ''}">
            <div class="endereco-header">
                <span class="endereco-nome">${endereco.nome}</span>
                ${endereco.principal ? '<span class="endereco-principal-badge">⭐ Principal</span>' : ''}
            </div>
            <div class="endereco-detalhes">
                ${endereco.rua}, ${endereco.numero}${endereco.complemento ? `, ${endereco.complemento}` : ''}<br>
                ${endereco.bairro}<br>
                ${endereco.cidade} - ${endereco.estado}<br>
                CEP: ${endereco.cep}
            </div>
            <div class="endereco-acoes">
                ${!endereco.principal ? `<button class="btn-endereco btn-principal-endereco" onclick="definirPrincipal(${endereco.id})">⭐ Definir como principal</button>` : ''}
                <button class="btn-endereco btn-editar-endereco" onclick="abrirEditar(${endereco.id})">✏️ Editar</button>
                <button class="btn-endereco btn-deletar-endereco" onclick="abrirDeletar(${endereco.id}, '${endereco.nome}')">🗑️ Excluir</button>
            </div>
        </div>
    `).join('');
}

// FUNÇÕES DOS MODAIS
function abrirAdicionar() {
    enderecoEditandoId = null;
    modalTitulo.textContent = 'Adicionar Endereço';
    formEndereco.reset();
    document.getElementById('cep2').value = '';
    modalEndereco.classList.add('show');
}

function abrirEditar(id) {
    const endereco = enderecos.find(e => e.id === id);
    if (!endereco) return;
    
    enderecoEditandoId = id;
    modalTitulo.textContent = 'Editar Endereço';
    
    document.getElementById('nomeEndereco').value = endereco.nome;
    document.getElementById('cep').value = endereco.cep;
    document.getElementById('rua').value = endereco.rua;
    document.getElementById('numero').value = endereco.numero;
    document.getElementById('complemento').value = endereco.complemento || '';
    document.getElementById('bairro').value = endereco.bairro;
    document.getElementById('cidade').value = endereco.cidade;
    document.getElementById('estado').value = endereco.estado;
    document.getElementById('cep2').value = endereco.cep;
    
    modalEndereco.classList.add('show');
}

function abrirDeletar(id, nome) {
    enderecoDeletandoId = id;
    enderecoDeletarNome.textContent = nome;
    modalDeletar.classList.add('show');
}

function definirPrincipal(id) {
    enderecos.forEach(e => e.principal = (e.id === id));
    salvarEnderecos();
    exibirEnderecos();
    mostrarMensagem('Endereço principal alterado!', 'sucesso');
}

function salvarEndereco(event) {
    event.preventDefault();
    
    const endereco = {
        id: enderecoEditandoId || Date.now(),
        nome: document.getElementById('nomeEndereco').value.trim(),
        cep: document.getElementById('cep').value,
        rua: document.getElementById('rua').value.trim(),
        numero: document.getElementById('numero').value.trim(),
        complemento: document.getElementById('complemento').value.trim(),
        bairro: document.getElementById('bairro').value.trim(),
        cidade: document.getElementById('cidade').value.trim(),
        estado: document.getElementById('estado').value,
        principal: false
    };
    
    if (!endereco.nome || !endereco.rua || !endereco.numero || !endereco.bairro || !endereco.cidade || !endereco.estado || !endereco.cep) {
        mostrarMensagem('Preencha todos os campos obrigatórios!', 'erro');
        return;
    }
    
    if (enderecoEditandoId) {
        const index = enderecos.findIndex(e => e.id === enderecoEditandoId);
        endereco.principal = enderecos[index].principal;
        enderecos[index] = endereco;
        mostrarMensagem('Endereço atualizado com sucesso!', 'sucesso');
    } else {
        if (enderecos.length === 0) endereco.principal = true;
        enderecos.push(endereco);
        mostrarMensagem('Endereço adicionado com sucesso!', 'sucesso');
    }
    
    salvarEnderecos();
    exibirEnderecos();
    fecharModalEndereco();
}

function deletarEndereco() {
    const index = enderecos.findIndex(e => e.id === enderecoDeletandoId);
    
    if (index !== -1) {
        const eraPrincipal = enderecos[index].principal;
        enderecos.splice(index, 1);
        
        if (eraPrincipal && enderecos.length > 0) enderecos[0].principal = true;
        
        salvarEnderecos();
        exibirEnderecos();
        mostrarMensagem('Endereço excluído com sucesso!', 'sucesso');
    }
    
    fecharModalDeletar();
}

function fecharModalEndereco() {
    modalEndereco.classList.remove('show');
    formEndereco.reset();
    enderecoEditandoId = null;
}

function fecharModalDeletar() {
    modalDeletar.classList.remove('show');
    enderecoDeletandoId = null;
}

// FUNÇÕES DE CEP
function mascaraCEP(valor) {
    const cep = valor.replace(/\D/g, '');
    return cep.length <= 5 ? cep : cep.replace(/^(\d{5})(\d{0,3})/, '$1-$2');
}

async function buscarCEP(cep) {
    const cepLimpo = cep.replace(/\D/g, '');
    if (cepLimpo.length !== 8) return;
    
    mostrarMensagem('Buscando endereço...', 'sucesso');
    
    try {
        const response = await fetch(`https://viacep.com.br/ws/${cepLimpo}/json/`);
        const dados = await response.json();
        
        if (!dados.erro) {
            document.getElementById('rua').value = dados.logradouro || '';
            document.getElementById('bairro').value = dados.bairro || '';
            document.getElementById('cidade').value = dados.localidade || '';
            document.getElementById('estado').value = dados.uf || '';
            mostrarMensagem('Endereço encontrado!', 'sucesso');
        } else {
            mostrarMensagem('CEP não encontrado!', 'erro');
        }
    } catch (error) {
        mostrarMensagem('Erro ao buscar CEP', 'erro');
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
document.getElementById('btnAddEndereco').addEventListener('click', abrirAdicionar);
document.getElementById('fecharModal').addEventListener('click', fecharModalEndereco);
document.getElementById('cancelarModal').addEventListener('click', fecharModalEndereco);
document.getElementById('fecharModalDeletar').addEventListener('click', fecharModalDeletar);
document.getElementById('cancelarDeletar').addEventListener('click', fecharModalDeletar);
document.getElementById('confirmarDeletar').addEventListener('click', deletarEndereco);
formEndereco.addEventListener('submit', salvarEndereco);

const cepInput = document.getElementById('cep');
cepInput.addEventListener('input', (e) => {
    e.target.value = mascaraCEP(e.target.value);
    if (e.target.value.replace(/\D/g, '').length === 8) {
        buscarCEP(e.target.value);
    }
});

cepInput.addEventListener('blur', () => {
    document.getElementById('cep2').value = cepInput.value;
});

window.addEventListener('click', (e) => {
    if (e.target === modalEndereco) fecharModalEndereco();
    if (e.target === modalDeletar) fecharModalDeletar();
});

// FUNÇÕES GLOBAIS E INICIALIZAÇÃO
window.abrirAdicionar = abrirAdicionar;
window.abrirEditar = abrirEditar;
window.abrirDeletar = abrirDeletar;
window.definirPrincipal = definirPrincipal;

carregarEnderecos();