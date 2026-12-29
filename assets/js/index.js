// Recupera os dados do usuário logado do localStorage
const userLogado = JSON.parse(localStorage.getItem("userLogado"));
const logado = document.querySelector("#logado");

// Exige token e usuário válidos; caso contrário, volta para o login
if (!localStorage.getItem("token") || !userLogado?.nome) {
  alert("Você precisa estar logado para acessar essa página");
  sair();
} else {
  // textContent evita que o nome seja interpretado como HTML
  const destaque = document.createElement("strong");
  destaque.textContent = userLogado.nome;
  logado.replaceChildren("Olá, ", destaque);
}

/**
 * Função para logout do usuário
 * Remove o token e os dados do usuário do localStorage
 * Redireciona para a página de login
 */
function sair() {
  localStorage.removeItem("token");
  localStorage.removeItem("userLogado");
  window.location.href = "./pages/signin.html";
}