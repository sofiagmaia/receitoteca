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
const mensagemLivroVazio = document.getElementById("recipes-empty");
const mensagemBuscaVazia = document.getElementById("no-results");

const formularioBusca = document.getElementById("search-form");
const campoBusca = document.getElementById("search-input");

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

function criarCardReceita(
  nome,
  categoria,
  ingredientes,
  preparo,
  tempo,
  rendimento,
) {
  // código que cria o card de receitas tanto quanto a pessoa confirma o formulário quanto quando a pessoa abrir a página de receitas
  const receita = document.createElement("div"); // cria a div pra ser adicionada a receita
  receita.classList.add("recipe-card"); // adiciona a classe recipe-card para poder mexer no CSS

  const indiceReceita = listaDeReceitasSalvas.findIndex(function (receitaSalva) {
  return (
    receitaSalva.nome === nome &&
    receitaSalva.ingredientes === ingredientes &&
    receitaSalva.preparo === preparo
    // findIndex percorre o array procurando um elemento que atenda à condição
    // receitaSalva representa cada objeto durante a busca
    // quando encontra, retorna a posição do array
    // se não encontrar ele retorna -1
  );
});

  const tituloReceita = document.createElement("h3"); // cria um título para a receita
  tituloReceita.textContent = nome; // pega o nome da receita do formulário
  receita.appendChild(tituloReceita); // coloca o título dentro da div da receita

  const textoCategoria = document.createElement("p"); // cria um parágrafo para a categoria
  textoCategoria.textContent = categoria; // coloca a categoria escolhida dentro do parágrafo
  textoCategoria.classList.add("recipe-category"); // adiciona a classe recipe-category pra mexer no CSS
  receita.appendChild(textoCategoria); // coloca o parágrafo dentro da div da receita

  const textoIngredientes = document.createElement("p"); // cria um parágrafo para os ingredientes
  textoIngredientes.textContent = "Ingredientes: " + ingredientes; // coloca os ingredientes dentro do parágrafo
  receita.appendChild(textoIngredientes); // coloca os ingredientes dentro do parágrafo

  const modoPreparo = document.createElement("p"); // cria um parágrafo para o modo de preparo
  modoPreparo.textContent = "Modo de preparo: " + preparo; // coloca o modo de preparo dentro do parágrafo
  receita.appendChild(modoPreparo); // coloca o parágrafo dentro da div da receita

  const tempoPreparo = document.createElement("p"); // cria um parágrafo para o tempo de preparo
  tempoPreparo.textContent = "Tempo de preparo: " + tempo; // coloca o tempo de preparo dentro do parágrafo
  receita.appendChild(tempoPreparo); // coloca o parágrafo dentro da div da receita

  const rendimentoDaReceita = document.createElement("p"); // cria um parágrafo para o rendimento da receita
  rendimentoDaReceita.textContent = "Rendimento: " + rendimento; // coloca o rendimento da receita dentro do parágrafo
  receita.appendChild(rendimentoDaReceita); // coloca o parágrafo dentro da div da receita

  listaReceitas.appendChild(receita); // adiciona o card completo da receita ao HTML
  mensagemLivroVazio.hidden = true;
}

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

  const objetoReceita = {
    // criando objeto pra usarmos no localStorage
    nome: nome,
    categoria: categoria,
    ingredientes: ingredientes,
    preparo: preparo,
    tempo: tempo,
    rendimento: rendimento,
  };

  listaDeReceitasSalvas.push(objetoReceita);
  // adiciona a nova receita ao array que já contém as receitas salvas

  const listaDeReceitasEmTexto = JSON.stringify(listaDeReceitasSalvas);
  // transforma o array atualizado em texto para armazenarmos no localStorage

  localStorage.setItem("receitas", listaDeReceitasEmTexto);
  // salva a lista atualizada no localStorage

  criarCardReceita(nome, categoria, ingredientes, preparo, tempo, rendimento);
  // chama a função criarCardReceita e passa os dados da receita

  alert("Sua receita foi salva com sucesso!");
  formulario.reset();
});

const receitasSalvas = localStorage.getItem("receitas");
// faz o JavaScript buscar no armazenamento do navegador as receitas que foram salvas anteriormente

let listaDeReceitasSalvas = [];

if (receitasSalvas !== null) {
  // verifica se já existem receitas salvas no navegador quando a pessoa abre a página "meu Livro"
  listaDeReceitasSalvas = JSON.parse(receitasSalvas); // transforma o texto recuperado do localStorage em dado JS
  listaDeReceitasSalvas.forEach(function (receita) {
    // forEach percorre cada elemento do array
    // function (receita) cria a função que será executada para cada elemento
    // receita representa uma receita por vez

    criarCardReceita(
      // chamamos a função criarCardReceita, que vai pegar os dados do objeto receita e criar o card novamente pra receitas que ja existem
      receita.nome,
      receita.categoria,
      receita.ingredientes,
      receita.preparo,
      receita.tempo,
      receita.rendimento,
    );
  });
}

formularioBusca.addEventListener("submit", function (event) {
  // addEventListener observa o evento submit no formulário de pesquisa
  // Quando a pessoa clicar em "Buscar", a função será executada

  event.preventDefault();
  // impede o comportamento padrão do formulário, que poderia recarregar a página

  const termoBusca = campoBusca.value.toLowerCase().trim();
  // campoBusca.value pega o texto que a pessoa digitou
  // toLowerCase transforma todas as letras em minúsculas
  // trim remove os espaços desnecessários do começo e do final do texto

  const receitasFiltradas = listaDeReceitasSalvas.filter(function (receita) {
    // a variável receitasFiltradas cria um novo array contendo apenas as receitas que passaram pela condição do filter()
    // filter() percorre todos os elementos do array listaDeReceitasSalvas
    // function (receita) cria uma função que será executada para cada elemento
    // receita representa uma receita por vez durante a verificação
    // receitasFiltradas vai guardar somente as receitas que atenderem à condição
    return (
      receita.nome.toLowerCase().includes(termoBusca) ||
      receita.ingredientes.toLowerCase().includes(termoBusca)
    );
    // receita.nome: acessa o nome da receita.
    // toLowerCase(): transforma em minúsculas.
    // includes(termoBusca): verifica se o texto pesquisado aparece ali.
  });

  listaReceitas.innerHTML = "";
  // limpa os cards que estavam sendo exibidos anteriormente

  if (receitasFiltradas.length === 0) {
  mensagemBuscaVazia.hidden = false;
} else {
  mensagemBuscaVazia.hidden = true;
}
// receitasFiltradas.length verifica quantas receitas foram encontradas
// hidden false faz a mensagem aparecer e true esconde

  receitasFiltradas.forEach(function (receita) {
    // função para mostrar na tela todas as receitas que foram encontradas pela pesquisa
    // forEach percorre cada receita encontrada
    // receita representa uma receita por vez
    // criarCardReceita recebe os dados da receita
    criarCardReceita(
      receita.nome,
      receita.categoria,
      receita.ingredientes,
      receita.preparo,
      receita.tempo,
      receita.rendimento,
    );
  });
});
