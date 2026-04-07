const senhaInput = document.getElementById("senha");
const forcaTexto = document.getElementById("forcaSenha");
const nomeInput = document.getElementById("nome");
const erroNome = document.getElementById("erroNome");
 
// força da senha
senhaInput.addEventListener("input", function () {
    const senha = senhaInput.value;
 
    if (senha.length < 5) {
        forcaTexto.textContent = "Senha fraca";
        forcaTexto.style.color = "red";
    }
    else if (senha.length < 8) {
        forcaTexto.textContent = "Senha média";
        forcaTexto.style.color = "yellow";
    }
    else {
        forcaTexto.textContent = "Senha forte";
        forcaTexto.style.color = "green";
    }
});
 
// remove aviso quando digitar nome
nomeInput.addEventListener("input", function () {
    if (nomeInput.value !== "") {
        erroNome.textContent = "";
    } else {
        erroNome.textContent = "* O nome é obrigatório";
    }
});
 
// valida no botão também
function cadastrar() {
    if (nomeInput.value === "") {
        erroNome.textContent = "* O nome é obrigatório";
    } else {
        erroNome.textContent = "";
        alert("Cadastro realizado com sucesso!");
    }
}