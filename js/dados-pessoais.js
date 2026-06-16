// VERIFICAÇÃO DE LOGIN
if (sessionStorage.getItem('usuarioLogado') !== 'true') {
    window.location.href = '../pages/login.html';
}

// DADOS DO USUÁRIO
let dadosUsuario = {
    nome: '',
    email: '',
    telefone: '(11) 99999-9999',
    nascimento: '1990-01-01',
    cpf: '***.***.***-**'
};

// FUNÇÕES PRINCIPAIS
function carregarDados() {
    const savedData = localStorage.getItem('dadosUsuario');
    if (savedData) {
        dadosUsuario = JSON.parse(savedData);
    } else {
        const email = sessionStorage.getItem('usuarioEmail');
        dadosUsuario.email = email || '';
        dadosUsuario.nome = email ? email.split('@')[0] : 'Usuário';
    }
    
    // Atualizar visualização
    document.getElementById('viewNome').textContent = dadosUsuario.nome || 'Não informado';
    document.getElementById('viewEmail').textContent = dadosUsuario.email || 'Não informado';
    document.getElementById('viewTelefone').textContent = dadosUsuario.telefone || 'Não informado';
    document.getElementById('viewNascimento').textContent = dadosUsuario.nascimento ? formatarData(dadosUsuario.nascimento) : 'Não informado';
    document.getElementById('viewCpf').textContent = dadosUsuario.cpf || 'Não informado';
    
    // Preencher formulário
    document.getElementById('nome').value = dadosUsuario.nome || '';
    document.getElementById('email').value = dadosUsuario.email || '';
    document.getElementById('telefone').value = dadosUsuario.telefone || '';
    document.getElementById('nascimento').value = dadosUsuario.nascimento || '';
    document.getElementById('cpf').value = dadosUsuario.cpf || '';
}

function formatarData(dataISO) {
    if (!dataISO) return '';
    const partes = dataISO.split('-');
    return partes.length === 3 ? `${partes[2]}/${partes[1]}/${partes[0]}` : dataISO;
}

function salvarDados() {
    dadosUsuario = {
        nome: document.getElementById('nome').value,
        email: document.getElementById('email').value,
        telefone: document.getElementById('telefone').value,
        nascimento: document.getElementById('nascimento').value,
        cpf: document.getElementById('cpf').value
    };
    
    localStorage.setItem('dadosUsuario', JSON.stringify(dadosUsuario));
    carregarDados();
    mostrarMensagem('Dados salvos com sucesso!', 'sucesso');
    document.body.classList.remove('editando');
}

function mostrarMensagem(texto, tipo) {
    const msg = document.createElement('div');
    msg.className = `mensagem ${tipo}`;
    msg.textContent = texto;
    document.body.appendChild(msg);
    setTimeout(() => msg.remove(), 3000);
}

// MÁSCARAS
function mascaraTelefone(valor) {
    let numeros = valor.replace(/\D/g, '');
    if (numeros.length <= 2) {
        return numeros.replace(/^(\d{0,2})/, '($1');
    } else if (numeros.length <= 6) {
        return numeros.replace(/^(\d{2})(\d{0,4})/, '($1) $2');
    } else if (numeros.length <= 10) {
        return numeros.replace(/^(\d{2})(\d{4})(\d{0,4})/, '($1) $2-$3');
    } else {
        return numeros.replace(/^(\d{2})(\d{5})(\d{0,4})/, '($1) $2-$3');
    }
}

function mascaraCPF(valor) {
    let numeros = valor.replace(/\D/g, '');
    if (numeros.length <= 3) {
        return numeros;
    } else if (numeros.length <= 6) {
        return numeros.replace(/^(\d{3})(\d{0,3})/, '$1.$2');
    } else if (numeros.length <= 9) {
        return numeros.replace(/^(\d{3})(\d{3})(\d{0,3})/, '$1.$2.$3');
    } else {
        return numeros.replace(/^(\d{3})(\d{3})(\d{3})(\d{0,2})/, '$1.$2.$3-$4');
    }
}

// EVENTOS
document.getElementById('btnEditar').addEventListener('click', () => {
    document.body.classList.add('editando');
});

document.getElementById('btnCancelar').addEventListener('click', () => {
    document.body.classList.remove('editando');
    carregarDados();
});

document.getElementById('formEditar').addEventListener('submit', (e) => {
    e.preventDefault();
    salvarDados();
});

const telefoneInput = document.getElementById('telefone');
const cpfInput = document.getElementById('cpf');

telefoneInput.addEventListener('input', (e) => {
    e.target.value = mascaraTelefone(e.target.value);
});

cpfInput.addEventListener('input', (e) => {
    e.target.value = mascaraCPF(e.target.value);
});

// INICIALIZAR
carregarDados();