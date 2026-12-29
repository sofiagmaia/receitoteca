const botaoNovaReceita = document.getElementById("open-recipe-form");
const formularioReceita = document.getElementById("adicionar-receita");

const nomeReceita = document.getElementById("recipe-name");
const categoriaReceita = document.getElementById("recipe-category");
const ingredientesReceita = document.getElementById("recipe-ingredients");
const preparoReceita = document.getElementById("recipe-preparation");
const tempoReceita = document.getElementById("recipe-time");
const rendimentoReceita = document.getElementById("recipe-servings");

const formulario = document.getElementById("recipe-form");
const listaReceitas = document.getElementById("recipes-list");

botaoNovaReceita.addEventListener("click", function () {
  // O botãoNovaReceita usa o método addEventListener para escutar o evento click
  // Quando esse evento acontece, a função é executada e o formulário aparece
  formularioReceita.hidden = false;

  formularioReceita.scrollIntoView({
    // scrollIntoView é um método faz a página rolar até o elemento
    behavior: "smooth",
    // behavior é uma propriedade que faz a página rolar até um elemento
    //smooth é suave e instant é instantâneo
    block: "start",
    // block é uma propriedade que define o alinhamento do elementom na tela (formulário)
    // start alinha o início do elemento com o início da área visível, center centraliza o elemento e end alinha com o final
  });
});

formulario.addEventListener("submit", function (event) {
  // addEventListener é o método que vê se o evento acontece em um elemento
  // submit é o evento que é observado
  // function (event) é a função que será executada se o evento de submit acontecer

  event.preventDefault();
  // event é o evento de enviar o formulário (submit)
  // preventDefault é um método que impede o comportamento padrão do navegador. esse comportamento padrão é aquilo que o navegador já faz automaticamente quando determinada ação acontece, sem precisar de JavaScript
  // no caso do formulário, quando a pessoa clica em "Salvar Receita" o navegador tenta enviar o formulário da maneira tradiciona e isso pode fazer a página recarregar ou navegar para outro endereço, mas quero que o JS receba os dados da receita sem sair da página

  const nome = nomeReceita.value;
  const categoria = categoriaReceita.value;
  const ingredientes = ingredientesReceita.value;
  const preparo = preparoReceita.value;
  const tempo = tempoReceita.value;
  const rendimento = rendimentoReceita.value;

const receita = document.createElement("div"); // cria a div pra ser adicionada a receita

const tituloReceita = document.createElement("h3"); // cria um título para a receita

tituloReceita.textContent = nome; // pega o nome da receita do formulário

receita.appendChild(tituloReceita); // coloca o título dentro da div da receita

const textoCategoria = document.createElement("p"); // cria um parágrafo para a categoria

textoCategoria.textContent = categoria; // coloca a categoria escolhida dentro do parágrafo

receita.appendChild(textoCategoria); // coloca o parágrafo dentro da div da receita

listaReceitas.appendChild(receita); // coloca o elemento receita dentro da variável listaReceitas

  alert("Sua receita foi salva com sucesso!");
  formulario.reset();
});


