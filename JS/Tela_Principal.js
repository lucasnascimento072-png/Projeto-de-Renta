// ELEMENTOS
const btnAbrirLogin = document.getElementById("btnAbrirLogin");
const modal = document.getElementById("loginModal");
const fecharModal = document.querySelector(".fechar");

const boxLogin = document.getElementById("boxLogin");
const boxCadastro = document.getElementById("boxCadastro");

const btnCriarConta = document.getElementById("btnCriarConta");
const btnVoltarLogin = document.getElementById("btnVoltarLogin");

// ABRIR MODAL
btnAbrirLogin.addEventListener("click", () => {
    modal.style.display = "flex";
    boxLogin.style.display = "block";
    boxCadastro.style.display = "none";
});

// FECHAR MODAL (X)
fecharModal.addEventListener("click", () => {
    modal.style.display = "none";
});

// FECHAR AO CLICAR FORA
window.addEventListener("click", (e) => {
    if (e.target === modal) {
        modal.style.display = "none";
    }
});

// IR PARA CADASTRO
btnCriarConta.addEventListener("click", () => {
    boxLogin.style.display = "none";
    boxCadastro.style.display = "block";
});

// VOLTAR PARA LOGIN
btnVoltarLogin.addEventListener("click", () => {
    boxCadastro.style.display = "none";
    boxLogin.style.display = "block";
});
