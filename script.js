const botaoNovaReceita = document.getElementById("open-recipe-form");
const formularioReceita = document.getElementById("adicionar-receita");

botaoNovaReceita.addEventListener("click", function () {
  // O botãoNovaReceita usa o método addEventListener para escutar o evento click
  // Quando esse evento acontece, a função é executada e o formulário aparece
  formularioReceita.hidden = false;
});

const nomeReceita = document.getElementById("recipe-name");
const categoriaReceita = document.getElementById("recipe-category");
const ingredientesReceita = document.getElementById("recipe-ingredients");
const preparoReceita = document.getElementById("recipe-preparation");
const tempoReceita = document.getElementById("recipe-time");
const rendimentoReceita = document.getElementById("recipe-servings");