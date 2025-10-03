function limparCamposEndereco() {
    document.getElementById('endereco').value = "";
    document.getElementById('bairro').value = "";
    document.getElementById('cidade').value = "";
    document.getElementById('estado').value = "";
    const erroCEP = document.getElementById("erroCEP");
    if (erroCEP) erroCEP.textContent = "";
}

async function buscarCEP() {
    const cepInput = document.getElementById('cep');
    const cep = cepInput.value.replace(/\D/g, '');
    const loadingSpan = document.getElementById('loadingCep');
    const erroCEPSpan = document.getElementById('erroCEP');

    limparCamposEndereco();

    if (cep.length !== 8) {
        if (cep.length > 0) {
             erroCEPSpan.textContent = "CEP deve conter 8 números.";
        }
        cepInput.classList.remove('campo-valido');
        cepInput.classList.add('campo-invalido');
        return;
    } else {
        erroCEPSpan.textContent = "";
        cepInput.classList.remove('campo-invalido');
    }

    if (loadingSpan) loadingSpan.style.display = 'inline';

    try {
        const response = await fetch(`https://viacep.com.br/ws/${cep}/json/`);
        if (!response.ok) {
            throw new Error(`Erro na requisição: ${response.status}`);
        }
        const data = await response.json();

        if (data.erro) {
            erroCEPSpan.textContent = "CEP não encontrado.";
            cepInput.classList.remove('campo-valido');
            cepInput.classList.add('campo-invalido');
        } else {
            document.getElementById('endereco').value = data.logradouro || "";
            document.getElementById('bairro').value = data.bairro || "";
            document.getElementById('cidade').value = data.localidade || "";
            document.getElementById('estado').value = data.uf || "";

            cepInput.classList.remove('campo-invalido');
            cepInput.classList.add('campo-valido');
            erroCEPSpan.textContent = ""; 

            document.getElementById('numero').focus();
        }
    } catch (error) {
        console.error("Falha ao buscar CEP:", error);
        erroCEPSpan.textContent = "Não foi possível buscar o CEP. Tente novamente.";
        cepInput.classList.remove('campo-valido');
        cepInput.classList.add('campo-invalido');
    } finally {
        if (loadingSpan) loadingSpan.style.display = 'none';
    }
}

function validarSenha() {
    const senhaInput = document.getElementById("senha");
    const senha = senhaInput.value;
    const erroSenha = document.getElementById("erroSenha");
    const regex = /^(?=.*[a-zA-Z])(?=.*\d)[A-Za-z\d]{6,}$/;

    if (!regex.test(senha)) {
        erroSenha.textContent = "A senha deve ter no mínimo 6 caracteres, contendo letras e números.";
        senhaInput.classList.add('campo-invalido');
        senhaInput.classList.remove('campo-valido');
        return false;
    } else {
        erroSenha.textContent = "";
        senhaInput.classList.remove('campo-invalido');
        senhaInput.classList.add('campo-valido');
        return true;
    }
}

function validarConfirmacaoSenha() {
    const senhaInput = document.getElementById("senha");
    const confirmarSenhaInput = document.getElementById("confirmarSenha");
    const erroConfirmarSenha = document.getElementById("erroConfirmarSenha");

    const senha = senhaInput.value;
    const confirmarSenha = confirmarSenhaInput.value;

    erroConfirmarSenha.textContent = "";
    confirmarSenhaInput.classList.remove('campo-invalido', 'campo-valido');

    if (confirmarSenha === "") {
        return true; 
    }

    if (senha !== confirmarSenha) {
        erroConfirmarSenha.textContent = "As senhas não coincidem.";
        confirmarSenhaInput.classList.add('campo-invalido');
        return false;
    } else {
        if (senhaInput.classList.contains('campo-valido')) {
            confirmarSenhaInput.classList.add('campo-valido');
        }
        return true; 
    }
}

function validarCPF() {
    const cpfInput = document.getElementById("cpf");
    const cpf = cpfInput.value.replace(/\D/g, '');
    const erroSpan = document.getElementById("erroCPF");
    mostrarErroCPF("", erroSpan); 
    cpfInput.classList.remove('campo-invalido', 'campo-valido');

    if (cpf.length !== 11 || /^(\d)\1{10}$/.test(cpf)) {
        mostrarErroCPF("CPF inválido. Verifique os números.", erroSpan);
        cpfInput.classList.add('campo-invalido');
        return false;
    }
    let soma = 0; let digito1;
    for (let i = 0; i < 9; i++) soma += parseInt(cpf.charAt(i)) * (10 - i);
    digito1 = 11 - (soma % 11);
    if (digito1 > 9) digito1 = 0;
    soma = 0; let digito2;
    for (let i = 0; i < 10; i++) soma += parseInt(cpf.charAt(i)) * (11 - i);
    digito2 = 11 - (soma % 11);
    if (digito2 > 9) digito2 = 0;
    if (digito1 !== parseInt(cpf.charAt(9)) || digito2 !== parseInt(cpf.charAt(10))) {
        mostrarErroCPF("CPF inválido. Dígitos verificadores não conferem.", erroSpan);
        cpfInput.classList.add('campo-invalido');
        return false;
    }
    cpfInput.classList.add('campo-valido');
    return true;

    function mostrarErroCPF(msg, spanElement) {
        if (spanElement) spanElement.textContent = msg;
    }
}

function formatarCPF(input) {
    let cpf = input.value.replace(/\D/g, '');
    if (cpf.length > 11) cpf = cpf.slice(0, 11);
    cpf = cpf.replace(/(\d{3})(\d)/, "$1.$2");
    cpf = cpf.replace(/(\d{3})(\d)/, "$1.$2");
    cpf = cpf.replace(/(\d{3})(\d{1,2})$/, "$1-$2");
    input.value = cpf;
}

function setupPasswordToggle(inputId, toggleButtonId) {
    const passwordInput = document.getElementById(inputId);
    const toggleButton = document.getElementById(toggleButtonId);

    const showIcon = `
        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"></path>
            <circle cx="12" cy="12" r="3"></circle>
        </svg>
    `;

    const hideIcon = `
        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M9.88 9.88a3 3 0 1 0 4.24 4.24"></path>
            <path d="M10.73 5.08A10.43 10.43 0 0 1 12 5c7 0 10 7 10 7a13.16 13.16 0 0 1-1.67 2.68"></path>
            <path d="M6.61 6.61A13.526 13.526 0 0 0 2 12s3 7 10 7a9.74 9.74 0 0 0 5.39-1.61"></path>
            <line x1="2" x2="22" y1="2" y2="22"></line>
        </svg>
    `;

    if (passwordInput && toggleButton) {
        toggleButton.innerHTML = showIcon;

        toggleButton.addEventListener('click', function() {
            const currentType = passwordInput.getAttribute('type');
            if (currentType === 'password') {
                passwordInput.setAttribute('type', 'text');
                this.innerHTML = hideIcon; 
                this.setAttribute('aria-label', 'Ocultar senha');
            } else {
                passwordInput.setAttribute('type', 'password');
                this.innerHTML = showIcon; 
                this.setAttribute('aria-label', 'Mostrar senha');
            }
        });
    }
}
document.addEventListener("DOMContentLoaded", function () {
    const cpfInput = document.getElementById("cpf");
    if (cpfInput) {
        cpfInput.addEventListener("input", function () { formatarCPF(this); });
        cpfInput.addEventListener("blur", validarCPF);
    }

    const senhaInput = document.getElementById("senha");
    const confirmarSenhaInput = document.getElementById("confirmarSenha"); 

    if (senhaInput) {
        senhaInput.addEventListener("blur", function () {
            validarSenha(); 
            if (confirmarSenhaInput && confirmarSenhaInput.value !== "") {
                validarConfirmacaoSenha();
            }
        });
    }
    
    if (confirmarSenhaInput) {
        confirmarSenhaInput.addEventListener("blur", validarConfirmacaoSenha);
    }

    const cepInput = document.getElementById('cep');
    if (cepInput) {
        cepInput.addEventListener('input', function (e) {
            let value = e.target.value.replace(/\D/g, ''); 
            if (value.length > 8) value = value.slice(0, 8); 
            value = value.replace(/(\d{5})(\d)/, '$1-$2');
            e.target.value = value;
        });
        cepInput.addEventListener('blur', buscarCEP);
    }

    const form = document.getElementById("meuFormulario");
    if (form) {
        form.addEventListener("submit", validarFormulario);
    }

    setupPasswordToggle('senha', 'toggleSenha');
    setupPasswordToggle('confirmarSenha', 'toggleConfirmarSenha');
});


function validarFormulario(event) {
    event.preventDefault(); 

    const senhaPrincipalValida = validarSenha();        
    const confirmacaoSenhaValida = validarConfirmacaoSenha(); 
    const cpfValido = validarCPF();
    
    if (!senhaPrincipalValida || !confirmacaoSenhaValida || !cpfValido) {
        if (!cpfValido && document.getElementById('cpf')) {
            document.getElementById('cpf').focus();
        } else if (!senhaPrincipalValida && document.getElementById('senha')) {
            document.getElementById('senha').focus();
        } else if (!confirmacaoSenhaValida && document.getElementById('confirmarSenha')) {
            document.getElementById('confirmarSenha').focus();
        }
    } else {
        salvarCadastroEredirecionar();
    }
}