function toggleSenha(idCampo) {
    const campo = document.getElementById(idCampo);
    const confirmar = document.getElementById('confirmarSenha');
    campo.type = campo.type === "password" ? "text" : "password";
    if(confirmar) confirmar.type = campo.type;
}

document.getElementById("cadastroForm").addEventListener("submit", function(event) {
    event.preventDefault();

    let nome = document.getElementById("nome").value.trim();
    let email = document.getElementById("email").value.trim();
    let telefone = document.getElementById("telefone").value.trim();
    let senha = document.getElementById("senha").value.trim();
    let confirmarSenha = document.getElementById("confirmarSenha").value.trim();
    
    let erroNome = document.getElementById("erroNome");
    let erroEmail = document.getElementById("erroEmail");
    let erroTelefone = document.getElementById("erroTelefone");
    let erroSenha = document.getElementById("erroSenha");
    let erroConfirmar = document.getElementById("erroConfirmarSenha");
    let mensagemSucesso = document.getElementById("mensagemSucesso");


    [erroNome, erroEmail, erroTelefone, erroSenha, erroConfirmar].forEach(el => el.textContent = "");
    mensagemSucesso.textContent = "";

    let valido = true;

    if (nome === "") { erroNome.textContent = "Nome é obrigatório!"; valido = false; }
    if (telefone === "") { erroTelefone.textContent = "Telefone é obrigatório!"; valido = false; }
    
    let emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) { erroEmail.textContent = "E-mail inválido!"; valido = false; }

    if (senha.length < 6) { erroSenha.textContent = "Mínimo 6 caracteres!"; valido = false; }
    
    if (senha !== confirmarSenha) {
        erroConfirmar.textContent = "As senhas não conferem!";
        valido = false;
    }

    if (valido) {
      
        let clientes = JSON.parse(localStorage.getItem("clientes")) || [];
        
        let novoCliente = { nome, email, telefone, senha };
        clientes.push(novoCliente);
        
        localStorage.setItem("clientes", JSON.stringify(clientes));

        mensagemSucesso.textContent = "Cadastro realizado com sucesso!";
        this.reset();
        setTimeout(() => {
            window.location.href = "login.html";
        }, 2000);
    }
});