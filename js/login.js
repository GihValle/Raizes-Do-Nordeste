// VERIFICAR SE JÁ ESTÁ LOGADO
if (sessionStorage.getItem('usuarioLogado') === 'true') {
    window.location.href = '../pages/home.html';
}

// ELEMENTOS DA PÁGINA
const form = document.getElementById('login-form');
const emailInput = document.getElementById('email');
const senhaInput = document.getElementById('senha');
const esqueciBtn = document.getElementById('esqueciSenha');
const cadastroBtn = document.getElementById('cadastroBtn');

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

// ENVIO DO FORMULÁRIO
form.addEventListener('submit', function(e) {
    e.preventDefault();
    
    const email = emailInput.value.trim();
    const senha = senhaInput.value.trim();
    let temErro = false;
    
    if (email === '') {
        mostrarErro(emailInput, 'Por favor, informe seu email');
        temErro = true;
    } else if (!emailValido(email)) {
        mostrarErro(emailInput, 'Digite um email válido');
        temErro = true;
    }
    
    if (senha === '') {
        mostrarErro(senhaInput, 'Por favor, informe sua senha');
        temErro = true;
    } else if (senha.length < 3) {
        mostrarErro(senhaInput, 'A senha deve ter pelo menos 3 caracteres');
        temErro = true;
    }
    
    if (!temErro) {
        sessionStorage.setItem('usuarioLogado', 'true');
        sessionStorage.setItem('usuarioEmail', email);
        
        mostrarMensagem('Login realizado com sucesso! Redirecionando...', '#4E7A4A');
        
        setTimeout(() => {
            window.location.href = '../pages/home.html';
        }, 1500);
    }
});

// BOTÕES
esqueciBtn.addEventListener('click', function(e) {
    e.preventDefault();
    mostrarMensagem('Instruções de recuperação enviadas para seu email!', '#4E7A4A');
});

cadastroBtn.addEventListener('click', function() {
    mostrarMensagem('Redirecionando para página de cadastro...', '#C65D2E');
    setTimeout(() => {
        window.location.href = '../pages/cadastro.html';
    }, 1500);
});