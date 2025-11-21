const cardContainer = document.querySelector(".card-container");
const campoBusca = document.querySelector("input[type='text']");
const botaoBusca = document.querySelector("#botao-busca");
let dados = [];

// Carrega os dados do JSON uma vez quando a página é carregada
async function carregarDados() {
    try {
        const resposta = await fetch("data.json");
        dados = await resposta.json();
        renderizarCards(dados); // Exibe todos os cards inicialmente
    } catch (error) {
        console.error("Erro ao carregar os dados:", error);
    }
}

function iniciarBusca() {
    const termoBusca = campoBusca.value.toLowerCase();
    const resultados = dados.filter(dado => 
        dado.nome.toLowerCase().includes(termoBusca)
    );
    renderizarCards(resultados);
}

function renderizarCards(cardsParaRenderizar) {
    cardContainer.innerHTML = ""; // Limpa o container antes de renderizar novos cards
    for (const dado of cardsParaRenderizar) {
        const article = document.createElement("article");
        article.classList.add("card");
        article.innerHTML = `                
        <h2>${dado.nome}</h2>
        <p>${dado.data_criacao}</p>
        <p>${dado.descricao}</p>
        <a href="${dado.link}" target="_blank">Saiba mais</a>`

        cardContainer.appendChild(article);
    }
}

botaoBusca.addEventListener("click", iniciarBusca);
campoBusca.addEventListener("keyup", (event) => {
    if (event.key === "Enter") {
        iniciarBusca();
    }
});

// Inicia o carregamento dos dados ao carregar o script
carregarDados();