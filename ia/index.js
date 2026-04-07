function cadastroAtivar() {
    const senha = document.getElementById("senha");
    const forca = document.getElementById("forcaSenha");
    const nome = document.getElementById("nome");
    const erro = document.getElementById("erroNome");

    // Validação da Senha
    senha.addEventListener("input", function() {
        if (senha.value.length < 5) {
            forca.textContent = "Senha fraca";
            forca.style.color = "red";
        } else if (senha.value.length < 8) {
            forca.textContent = "Senha média";
            forca.style.color = "yellow";
        } else {
            forca.textContent = "Senha forte";
            forca.style.color = "green";
        }
    });

    // Função única para o nome (para não repetir código)
    function validar() {
        if (nome.value === "") {
            erro.textContent = "* O nome é obrigatório";
            return false;
        }
        erro.textContent = "";
        return true;
    }

    nome.addEventListener("input", validar);

    // O botão agora só chama a função de validar que já criamos
    window.cadastrar = function() {
        if (validar()) {
            alert("Cadastro realizado com sucesso!");
        }
    };
}