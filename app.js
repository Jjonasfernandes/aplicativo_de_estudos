// =========================================
// ELEMENTOS DA PÁGINA
// =========================================
const root = document.documentElement;
const btnTema = document.getElementById("btnTema");
const ano = document.getElementById("ano");
const formulario = document.getElementById("formNewsletter");
const toast = document.getElementById("toast");
const btnEnviar = document.getElementById("btnEnviar");
const textoBotao = btnEnviar.querySelector(".texto-btn");
const nome = document.getElementById("nome");
const email = document.getElementById("email");

// =========================================
// INICIALIZAÇÃO
// =========================================
ano.textContent = new Date().getFullYear();
carregarTema();

btnTema.addEventListener("click", alternarTema);
formulario.addEventListener("submit", enviarFormulario);

// =========================================
// TEMA
// =========================================
function carregarTema() {
    const temaSalvo = localStorage.getItem("tema");
    const prefereEscuro = window.matchMedia("(prefers-color-scheme: dark)").matches;
    const tema = temaSalvo || (prefereEscuro ? "escuro" : "claro");
    root.setAttribute("data-tema", tema);
    atualizarBotaoTema();
}

function alternarTema() {
    const novoTema = root.getAttribute("data-tema") === "escuro" ? "claro" : "escuro";
    root.setAttribute("data-tema", novoTema);
    localStorage.setItem("tema", novoTema);
    atualizarBotaoTema();
}

function atualizarBotaoTema() {
    const escuro = root.getAttribute("data-tema") === "escuro";
    btnTema.textContent = escuro ? "☀️ Tema Claro" : "🌙 Tema Escuro";
    btnTema.setAttribute("aria-label", escuro ? "Mudar para tema claro" : "Mudar para tema escuro");
}

// =========================================
// FORMULÁRIO
// =========================================
function enviarFormulario(evento) {
    evento.preventDefault();
    limparErros();
    let valido = true;

    if (nome.value.trim().length < 3) {
        mostrarErro(nome, "Digite um nome com pelo menos 3 caracteres.");
        valido = false;
    }

    if (!validarEmail(email.value)) {
        mostrarErro(email, "Digite um e-mail válido.");
        valido = false;
    }

    if (!valido) return;

    btnEnviar.disabled = true;
    textoBotao.textContent = "⏳ Enviando...";

    setTimeout(() => {
        btnEnviar.disabled = false;
        textoBotao.textContent = "🚀 Quero receber novidades";
        formulario.reset();
        mostrarToast("Cadastro realizado com sucesso!");
        limparEstados();
    }, 1800);
}

// =========================================
// VALIDAÇÃO
// =========================================
function validarEmail(email) {
    return /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-z]{2,}$/.test(email);
}

function mostrarErro(input, mensagem) {
    input.classList.add("invalido");
    input.classList.remove("valido");
    input.parentElement.nextElementSibling.textContent = mensagem;
}

function limparErros() {
    document.querySelectorAll(".erro").forEach(erro => erro.textContent = "");
    limparEstados();
}

function limparEstados() {
    document.querySelectorAll("input").forEach(input => {
        input.classList.remove("invalido", "valido");
    });
}

// =========================================
// TOAST
// =========================================
function mostrarToast(mensagem) {
    toast.textContent = mensagem;
    toast.classList.add("show");
    setTimeout(() => toast.classList.remove("show"), 3500);
}
