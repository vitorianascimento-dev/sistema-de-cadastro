const form = document.getElementById("login-form");

const usernameInput = document.getElementById("username");
const emailInput = document.getElementById("email");
const senhaInput = document.getElementById("password");
const confirmSenhaInput = document.getElementById("confirm-password");

const mensagem = document.getElementById("mensagem");

function validarUsername(){
    if(usernameInput.value.trim().length < 3){
        alert("O nome de usuário deve ter no mínimo 3 letras.");
        return false;
    }
    return true;
}

function validarEmail(){
    if(!emailInput.validity.valid){
        alert("Digite um e-mail válido.");
        return false;
    }

    
    if(!emailInput.value.includes("@")){
        alert("O e-mail deve conter o símbolo @.");
        return false;
    }

    return true;
}

function validarSenhas(){
    if(senhaInput.value !== confirmSenhaInput.value){
        mensagem.textContent = "❌ As senhas não coincidem.";
        mensagem.style.color = "red";
        return false;
    }
    mensagem.textContent = "✔ As senhas coincidem.";
    mensagem.style.color = "green";
    return true;
}

confirmSenhaInput.addEventListener("input", validarSenhas);

form.addEventListener("submit", function(e){
    e.preventDefault();

    if(!validarUsername()) return;
    if(!validarEmail()) return;
    if(!validarSenhas()) return;

    alert("Cadastro realizado com sucesso!");
});