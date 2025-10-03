function salvarCadastroEredirecionar() {
    const verificationCode = Math.floor(100000 + Math.random() * 900000).toString();
    const novoUsuario = {
        nome: document.getElementById('nome').value,
        dataNascimento: document.getElementById('dataNascimento').value,
        cpf: document.getElementById('cpf').value,
        cep: document.getElementById('cep').value,
        endereco: document.getElementById('endereco').value,
        numero: document.getElementById('numero').value,
        complemento: document.getElementById('complemento').value,
        bairro: document.getElementById('bairro').value,
        cidade: document.getElementById('cidade').value,
        estado: document.getElementById('estado').value,
        usuario: document.getElementById('usuario').value,
        email: document.getElementById('email').value,
        senha: document.getElementById('senha').value,
        verificationCode: verificationCode,
    };
    const users = JSON.parse(localStorage.getItem('users')) || [];
    if (users.find(user => user.email === novoUsuario.email)) {
        alert('Este email já está cadastrado.');
        return; 
    }
    users.push(novoUsuario);
    localStorage.setItem('users', JSON.stringify(users));
    document.getElementById('codigo-gerado').innerText = verificationCode;
    document.getElementById('popup-codigo').style.display = 'flex';
}

document.addEventListener('DOMContentLoaded', () => {

    const btnIrLogin = document.getElementById('btn-ir-login');
    if (btnIrLogin) {
        btnIrLogin.addEventListener('click', () => {
            window.location.href = 'login.html';
        });
    }
    
    const loginForm = document.getElementById('login-form'); 
    if (loginForm) {
        loginForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const email = document.getElementById('email').value;
            const senha = document.getElementById('senha').value;
            const users = JSON.parse(localStorage.getItem('users')) || [];
            const user = users.find(u => u.email === email && u.senha === senha);

            if (user) {
                document.getElementById('login-container').style.display = 'none';
                document.getElementById('popup-verificacao').style.display = 'flex';
                sessionStorage.setItem('userToVerify', user.email);
            } else {
                alert('Email ou senha incorretos.');
            }
        });
    }

    const formVerificacao = document.getElementById('form-verificacao');
    if (formVerificacao) {
        formVerificacao.addEventListener('submit', (e) => {
            e.preventDefault();
            const codigoDigitado = document.getElementById('codigo-verificacao').value;
            const msgErroCodigo = document.getElementById('codigo-error-msg');
            const emailToVerify = sessionStorage.getItem('userToVerify');
            
            if (!emailToVerify) {
                 window.location.href = 'login.html';
                 return;
            }

            const users = JSON.parse(localStorage.getItem('users')) || [];
            const user = users.find(u => u.email === emailToVerify);

            if (user && user.verificationCode === codigoDigitado) {
                localStorage.setItem('sessionToken', 'true');
                localStorage.setItem('loggedInUser', user.nome); 
                sessionStorage.removeItem('userToVerify');
                alert('Login bem-sucedido!');
                window.location.href = 'index.html';
            } else {
                msgErroCodigo.style.display = 'block';
            }
        });
    }
    
    const nav = document.querySelector('nav');
    const loggedInUser = localStorage.getItem('loggedInUser');
    if (loggedInUser && nav) {
        const loginLink = nav.querySelector('a[href="login.html"]');
        if (loginLink) {
            loginLink.remove();
            const userMenu = document.createElement('div');
            userMenu.classList.add('user-menu');
            const greeting = document.createElement('span');
            greeting.classList.add('user-greeting');
            greeting.textContent = `Olá, ${loggedInUser.split(' ')[0]}!`;
            const popup = document.createElement('div');
            popup.classList.add('logout-popup');
            const logoutLink = document.createElement('a');
            logoutLink.href = '#';
            logoutLink.textContent = 'Sair';
            logoutLink.addEventListener('click', () => {
                localStorage.removeItem('sessionToken');
                localStorage.removeItem('loggedInUser');
                alert('Você foi desconectado.');
                window.location.href = 'index.html'; 
            });
            popup.appendChild(logoutLink);
            userMenu.appendChild(greeting);
            userMenu.appendChild(popup);    
            nav.appendChild(userMenu);
        }
    }
});

function protegerPagina() {
    if (!localStorage.getItem('sessionToken')) {
        alert("Acesso negado. Por favor, faça o login.");
        window.location.href = 'login.html';
    }
}