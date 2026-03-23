document.getElementById("loginForm").addEventListener("submit", function(event) {
    event.preventDefault();

    let email = document.getElementById("email").value.trim();
    let senha = document.getElementById("senha").value.trim();

    let erroEmail = document.getElementById("erroEmail");
    let erroSenha = document.getElementById("erroSenha");
    let mensagemErro = document.getElementById("mensagemErro");
    let mensagemSucesso = document.getElementById("mensagemSucesso");

    erroEmail.textContent = "";
    erroSenha.textContent = "";
    mensagemErro.textContent = "";

    let clientes = JSON.parse(localStorage.getItem("clientes")) || [];
    
    let usuario = clientes.find(c => c.email === email);

    if (!usuario) {
        erroEmail.textContent = "E-mail não encontrado"; [70]
        return;
    }

    if (usuario.senha !== senha) {
        erroSenha.textContent = "Senha incorreta"; [70]
        return;
    }

    localStorage.setItem("usuarioLogado", JSON.stringify(usuario));

    mensagemSucesso.textContent = "Login realizado com sucesso!"; [70]
    setTimeout(() => {
        window.location.href = "areaCliente.html"; [70]
    }, 2000);
});