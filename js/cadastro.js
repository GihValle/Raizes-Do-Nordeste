// VERIFICAÇÃO DE LOGIN
if (sessionStorage.getItem('usuarioLogado') === 'true') {
    window.location.href = '../index.html';
}

// ELEMENTOS
const form = document.getElementById('cadastro-form');
const nomeInput = document.getElementById('nome');
const emailInput = document.getElementById('email');
const telefoneInput = document.getElementById('telefone');
const senhaInput = document.getElementById('senha');
const confirmarInput = document.getElementById('confirmar-senha');
const termosCheckbox = document.getElementById('termos');

// FUNÇÕES AUXILIARES
function mostrarMensagem(texto, cor) {
    const msgAntiga = document.querySelector('.mensagem-flutuante');
    if (msgAntiga) msgAntiga.remove();
    
    const msg = document.createElement('div');
    msg.className = 'mensagem-flutuante';
    msg.textContent = texto;
    msg.style.cssText = `
        position: fixed; bottom: 20px; left: 50%; transform: translateX(-50%);
        background-color: ${cor}; color: white; padding: 12px 24px;
        border-radius: 40px; font-size: 14px; font-family: Poppins, sans-serif;
        font-weight: 500; z-index: 999; box-shadow: 0 4px 12px rgba(0,0,0,0.15);
        text-align: center;
    `;
    document.body.appendChild(msg);
    
    setTimeout(() => {
        msg.style.opacity = '0';
        msg.style.transition = 'opacity 0.5s';
        setTimeout(() => msg.remove(), 500);
    }, 3000);
}

function mostrarErro(campo, mensagem) {
    const erroAntigo = campo.parentElement.querySelector('.erro');
    if (erroAntigo) erroAntigo.remove();
    
    const erro = document.createElement('div');
    erro.className = 'erro';
    erro.textContent = mensagem;
    campo.parentElement.appendChild(erro);
    
    campo.style.borderColor = '#C65D2E';
    campo.style.backgroundColor = '#FFF8F5';
    
    campo.addEventListener('input', function() {
        const erroAtual = campo.parentElement.querySelector('.erro');
        if (erroAtual) erroAtual.remove();
        campo.style.borderColor = '#E9A03B';
        campo.style.backgroundColor = 'white';
    }, { once: true });
}

function emailValido(email) {
    return email.includes('@') && email.includes('.');
}

function telefoneValido(telefone) {
    const numeros = telefone.replace(/\D/g, '');
    return numeros.length >= 10 && numeros.length <= 11;
}

// Máscara de telefone
telefoneInput.addEventListener('input', function(e) {
    let valor = e.target.value.replace(/\D/g, '');
    if (valor.length <= 11) {
        if (valor.length <= 2) {
            valor = valor.replace(/^(\d{0,2})/, '($1');
        } else if (valor.length <= 6) {
            valor = valor.replace(/^(\d{2})(\d{0,4})/, '($1) $2');
        } else if (valor.length <= 10) {
            valor = valor.replace(/^(\d{2})(\d{4})(\d{0,4})/, '($1) $2-$3');
        } else {
            valor = valor.replace(/^(\d{2})(\d{5})(\d{0,4})/, '($1) $2-$3');
        }
        e.target.value = valor;
    }
});

// ENVIO DO FORMULÁRIO
form.addEventListener('submit', function(e) {
    e.preventDefault();
    
    const nome = nomeInput.value.trim();
    const email = emailInput.value.trim();
    const telefone = telefoneInput.value.trim();
    const senha = senhaInput.value.trim();
    const confirmarSenha = confirmarInput.value.trim();
    let temErro = false;
    
    // Nome
    if (nome === '') {
        mostrarErro(nomeInput, 'Digite seu nome completo');
        temErro = true;
    } else if (nome.length < 3) {
        mostrarErro(nomeInput, 'Nome muito curto');
        temErro = true;
    }
    
    // Email
    if (email === '') {
        mostrarErro(emailInput, 'Digite seu email');
        temErro = true;
    } else if (!emailValido(email)) {
        mostrarErro(emailInput, 'Digite um email válido');
        temErro = true;
    }
    
    // Telefone
    if (telefone === '') {
        mostrarErro(telefoneInput, 'Digite seu telefone');
        temErro = true;
    } else if (!telefoneValido(telefone)) {
        mostrarErro(telefoneInput, 'Digite um telefone válido (com DDD)');
        temErro = true;
    }
    
    // Senha
    if (senha === '') {
        mostrarErro(senhaInput, 'Crie uma senha');
        temErro = true;
    } else if (senha.length < 3) {
        mostrarErro(senhaInput, 'A senha deve ter pelo menos 3 caracteres');
        temErro = true;
    }
    
    // Confirmar senha
    if (confirmarSenha === '') {
        mostrarErro(confirmarInput, 'Confirme sua senha');
        temErro = true;
    } else if (senha !== confirmarSenha) {
        mostrarErro(confirmarInput, 'As senhas não coincidem');
        temErro = true;
    }
    
    // Termos
    if (!termosCheckbox.checked) {
        mostrarMensagem('Você precisa aceitar os termos de uso', '#C65D2E');
        temErro = true;
    }
    
    // Cadastrar
    if (!temErro) {
        const usuario = { nome, email, telefone, senha };
        localStorage.setItem('usuarioCadastrado', JSON.stringify(usuario));
        mostrarMensagem('Cadastro realizado com sucesso! Redirecionando...', '#4E7A4A');
        
        setTimeout(() => {
            window.location.href = 'login.html';
        }, 2000);
    }
});