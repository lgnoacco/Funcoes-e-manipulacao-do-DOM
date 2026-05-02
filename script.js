const data = {
    produtos: [
        { id: 1, nome: "Teclado", preco: 150.00, categoria: "Informática", imagem: "https://images.unsplash.com/photo-1595225476474-87563907a212?auto=format&fit=crop&w=300&q=80", descricao: "Teclado básico.", emEstoque: true },
        { id: 2, nome: "Mouse", preco: 50.00, categoria: "Informática", imagem: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?auto=format&fit=crop&w=300&q=80", descricao: "Mouse com fio.", emEstoque: true },
        { id: 3, nome: "Monitor", preco: 800.00, categoria: "Informática", imagem: "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?auto=format&fit=crop&w=300&q=80", descricao: "Monitor 24 polegadas.", emEstoque: false },
        { id: 4, nome: "Cadeira", preco: 500.00, categoria: "Móveis", imagem: "https://images.unsplash.com/photo-1505843490538-5133c6c7d0e1?auto=format&fit=crop&w=300&q=80", descricao: "Cadeira de escritório.", emEstoque: true },
        { id: 5, nome: "Mesa", preco: 300.00, categoria: "Móveis", imagem: "https://images.unsplash.com/photo-1518455027359-f3f8164ba6bd?auto=format&fit=crop&w=300&q=80", descricao: "Mesa de madeira.", emEstoque: true },
        { id: 6, nome: "Caderno", preco: 20.00, categoria: "Papelaria", imagem: "https://images.unsplash.com/photo-1501618669935-18b6ecb13d6d?q=80&w=1149&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D", descricao: "Caderno 100 folhas.", emEstoque: true },
        { id: 7, nome: "Caneta", preco: 5.00, categoria: "Papelaria", imagem: "https://images.unsplash.com/photo-1585336261022-680e295ce3fe?auto=format&fit=crop&w=300&q=80", descricao: "Caneta azul.", emEstoque: true },
        { id: 8, nome: "Mochila", preco: 120.00, categoria: "Acessórios", imagem: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=300&q=80", descricao: "Mochila escolar.", emEstoque: false }
    ]
};

const list = document.getElementById("product-list");
const details = document.getElementById("product-details");
const search = document.querySelector("#search");
const category = document.querySelector("#category");
const btnRender = document.querySelector("#btnRender");

function formatPrice(preco) {
    return "R$ " + preco.toFixed(2);
}

function createProductCard(produto) {
    const card = document.createElement("div");
    card.classList.add("card");
    card.setAttribute("data-id", produto.id);
    
    card.style.borderRadius = "8px";

    card.innerHTML = `
        <img src="${produto.imagem}" alt="Imagem do produto" style="object-fit: cover;">
        <h3>${produto.nome}</h3>
        <p>Preço: ${formatPrice(produto.preco)}</p>
        <p>Categoria: ${produto.categoria}</p>
        <button class="btn-detalhes">Ver detalhes</button>
        <button class="btn-destaque">Destacar</button>
    `;

    const btnDetalhes = card.querySelector(".btn-detalhes");
    const btnDestaque = card.querySelector(".btn-destaque");

    btnDetalhes.addEventListener("click", function() {
        showProductDetails(produto);
    });

    btnDestaque.addEventListener("click", function() {
        card.classList.add("highlight");
    });

    return card;
}

function renderProducts(arrayDeProdutos) {
    list.innerHTML = "";
    
    for (let i = 0; i < arrayDeProdutos.length; i++) {
        const cardPronto = createProductCard(arrayDeProdutos[i]);
        list.appendChild(cardPronto);
    }

    const todosOsCards = document.querySelectorAll(".card");
    console.log("Quantidade de cards na tela: " + todosOsCards.length);
}

function renderCategories() {
    const listaCategorias = ["Informática", "Móveis", "Papelaria", "Acessórios"];
    
    for (let i = 0; i < listaCategorias.length; i++) {
        const option = document.createElement("option");
        option.setAttribute("value", listaCategorias[i]);
        option.innerHTML = listaCategorias[i];
        category.appendChild(option);
    }
}

function showProductDetails(produto) {
    let textoEstoque = "";
    if (produto.emEstoque === true) {
        textoEstoque = "Disponível";
    } else {
        textoEstoque = "Esgotado";
    }

    details.innerHTML = `
        <h2>${produto.nome}</h2>
        <p><strong>Descrição:</strong> ${produto.descricao}</p>
        <p><strong>Preço:</strong> ${formatPrice(produto.preco)}</p>
        <p><strong>Categoria:</strong> ${produto.categoria}</p>
        <p><strong>Estoque:</strong> ${textoEstoque}</p>
    `;
}

function filterProducts() {
    const textoDigitado = search.value.toLowerCase();
    const categoriaSelecionada = category.value;

    const produtosFiltrados = [];
    
    for (let i = 0; i < data.produtos.length; i++) {
        const p = data.produtos[i];
        
        const bateNome = p.nome.toLowerCase().includes(textoDigitado);
        const bateCategoria = (categoriaSelecionada === "Todas" || p.categoria === categoriaSelecionada);
        
        if (bateNome && bateCategoria) {
            produtosFiltrados.push(p);
        }
    }

    renderProducts(produtosFiltrados);
}

search.addEventListener("input", filterProducts);
category.addEventListener("change", filterProducts);

btnRender.addEventListener("click", function() {
    renderProducts(data.produtos);
});

renderCategories();
renderProducts(data.produtos);