
/* ==========================================
   JM iPHONES - CATÁLOGO DE PRODUTOS
========================================== */

// Troque pelo número real da loja, incluindo 55 + DDD.
const WHATSAPP_NUMBER = "5573981298964";

const PASTA_IMAGENS = "imagens";

// CATÁLOGO DE PRODUTOS
const produtos = [
  {
    nome: "iPhone 14",
    armazenamento: "128GB",
    categoria: "iphone",
    pasta: "iphone-14-128gb",
    cores: [
      { nome: "Amarelo", arquivo: "iphone-14-128gb-amarelo.jpeg", cor: "#e7d18a" },
      { nome: "Azul", arquivo: "iphone-14-128gb-azul.jpeg", cor: "#8bb6dc" },
      { nome: "Estelar", arquivo: "iphone-14-128gb-estelar.jpeg", cor: "#d9d4c9" },
      { nome: "Preto", arquivo: "iphone-14-128gb-preto.jpeg", cor: "#33383e" },
      { nome: "Roxo", arquivo: "iphone-14-128gb-roxo.jpeg", cor: "#a99acb" },
      { nome: "Vermelho", arquivo: "iphone-14-128gb-vermelho.jpeg", cor: "#b92c3c" }
    ]
  },
  {
    nome: "iPhone 14 Pro",
    armazenamento: "128GB",
    categoria: "iphone",
    pasta: "iphone-14-pro-128gb",
    cores: [
      { nome: "Dourado", arquivo: "iphone-14-pro-128gb-dourado.jpeg", cor: "#d7bd8c" },
      { nome: "Prateado", arquivo: "iphone-14-pro-128gb-prateado-silver.jpeg", cor: "#d7dce3" },
      { nome: "Preto espacial", arquivo: "iphone-14-pro-128gb-preto-espacial.jpeg", cor: "#41454b" },
      { nome: "Roxo profundo", arquivo: "iphone-14-pro-128gb-roxo-profundo.jpeg", cor: "#786b91" }
    ]
  },
  {
    nome: "iPhone 14 Pro",
    armazenamento: "256GB",
    categoria: "iphone",
    pasta: "iphone-14-pro-256gb",
    cores: [
      { nome: "Dourado", arquivo: "iphone-14-pro-256gb-dourado.jpeg", cor: "#d7bd8c" },
      { nome: "Prateado", arquivo: "iphone-14-pro-256gb-prateado-silver.jpeg", cor: "#d7dce3" },
      { nome: "Preto espacial", arquivo: "iphone-14-pro-256gb-preto-espacial.jpeg", cor: "#41454b" },
      { nome: "Roxo profundo", arquivo: "iphone-14-pro-256gb-roxo-profundo.jpeg", cor: "#786b91" }
    ]
  },
  {
    nome: "iPhone 15",
    armazenamento: "128GB",
    categoria: "iphone",
    pasta: "iphone-15-128gb",
    cores: [
      { nome: "Amarelo", arquivo: "iphone-15-128gb-amarelo.jpeg", cor: "#e8d69a" },
      { nome: "Azul", arquivo: "iphone-15-128gb-azul.jpeg", cor: "#9bbde0" },
      { nome: "Preto", arquivo: "iphone-15-128gb-preto.jpeg", cor: "#34383e" },
      { nome: "Verde", arquivo: "iphone-15-128gb-verde.jpeg", cor: "#b2c9b6" }
    ]
  },
  {
    nome: "iPhone 15 Pro",
    armazenamento: "256GB",
    categoria: "iphone",
    pasta: "iphone-15-pro-256gb",
    cores: [
      { nome: "Titânio azul", arquivo: "iphone-15-pro-256gb-titano-azul.jpeg", cor: "#647e9b" },
      { nome: "Titânio branco", arquivo: "iphone-15-pro-256gb-titano-branco.jpeg", cor: "#d9dce0" },
      { nome: "Titânio natural", arquivo: "iphone-15-pro-256gb-titano-natural.jpeg", cor: "#aaa69b" },
      { nome: "Titânio preto", arquivo: "iphone-15-pro-256gb-titano-preto.jpeg", cor: "#44464b" }
    ]
  },
  {
    nome: "iPhone 15 Pro Max",
    armazenamento: "256GB",
    categoria: "iphone",
    pasta: "iphone-15-pro-max-256gb",
    cores: [
      { nome: "Titânio azul", arquivo: "iphone-15-pro-max-256gb-titano-azul.jpeg", cor: "#647e9b" },
      { nome: "Titânio branco", arquivo: "iphone-15-pro-max-256gb-titano-branco.jpeg", cor: "#d9dce0" },
      { nome: "Titânio natural", arquivo: "iphone-15-pro-max-256gb-titano-natural.jpeg", cor: "#aaa69b" },
      { nome: "Titânio preto", arquivo: "iphone-15-pro-max-256gb-titano-preto.jpeg", cor: "#44464b" }
    ]
  },
  {
    nome: "iPhone 16",
    armazenamento: "128GB",
    categoria: "iphone",
    pasta: "iphone-16-128gb",
    cores: [
      { nome: "Branco", arquivo: "iphone-16-128gb-branco.jpeg", cor: "#e4e5e7" },
      { nome: "Preto", arquivo: "iphone-16-128gb-preto.jpeg", cor: "#34383d" },
      { nome: "Rosa", arquivo: "iphone-16-128gb-rosa.jpeg", cor: "#e5aebc" },
      { nome: "Ultramarino", arquivo: "iphone-16-128gb-ultramarino.jpeg", cor: "#536fbd" },
      { nome: "Verde acinzentado", arquivo: "iphone-16-128gb-verde-acinzentado.jpeg", cor: "#a3b5a8" }
    ]
  },
  {
    nome: "iPhone 16 Pro",
    armazenamento: "128GB",
    categoria: "iphone",
    pasta: "iphone-16-pro-128gb",
    cores: [
      { nome: "Titânio branco", arquivo: "iphone-16-pro-128gb-titano-branco.jpeg", cor: "#d8dce0" },
      { nome: "Titânio deserto", arquivo: "iphone-16-pro-128gb-titano-deserto.jpeg", cor: "#c9b49b" },
      { nome: "Titânio natural", arquivo: "iphone-16-pro-128gb-titano-natural.jpeg", cor: "#a9a49a" },
      { nome: "Titânio preto", arquivo: "iphone-16-pro-128gb-titano-preto.jpeg", cor: "#42454a" }
    ]
  },
  {
    nome: "iPhone 16 Pro Max",
    armazenamento: "256GB",
    categoria: "iphone",
    pasta: "iphone-16-pro-max-256gb",
    cores: [
      { nome: "Titânio branco", arquivo: "iphone-16-pro-max-256gb-titano-branco.jpeg", cor: "#d8dce0" },
      { nome: "Titânio deserto", arquivo: "iphone-16-pro-max-256gb-titano-deserto.jpeg", cor: "#c9b49b" },
      { nome: "Titânio natural", arquivo: "iphone-16-pro-max-256gb-titano-natural.jpeg", cor: "#a9a49a" },
      { nome: "Titânio preto", arquivo: "iphone-16-pro-max-256gb-titano-preto.jpeg", cor: "#42454a" }
    ]
  },
  {
    nome: "iPhone 17",
    armazenamento: "256GB",
    categoria: "iphone",
    pasta: "iphone-17-256gb",
    cores: [
      { nome: "Azul névoa", arquivo: "iphone-17-256gb-azul-neblina.jpeg", cor: "#a9c6dc" },
      { nome: "Branco", arquivo: "iphone-17-256gb-branco.jpeg", cor: "#e6e8eb" },
      { nome: "Lavanda", arquivo: "iphone-17-256gb-lavanda.jpeg", cor: "#c1b5db" },
      { nome: "Preto", arquivo: "iphone-17-256gb-preto.jpeg", cor: "#33373c" }
    ]
  },
  {
    nome: "iPhone 17 Pro",
    armazenamento: "256GB",
    categoria: "iphone",
    pasta: "iphone-17-pro-256gb",
    cores: [
      { nome: "Azul intenso", arquivo: "iphone-17-pro-256gb-azul-intenso.jpeg", cor: "#315c9a" },
      { nome: "Laranja cósmico", arquivo: "iphone-17-pro-256gb-laranja-cósmico.jpeg", cor: "#d77a3e" },
      { nome: "Prateado", arquivo: "iphone-17-pro-256gb-prateado.jpeg", cor: "#d8dce0" }
    ]
  },
  {
    nome: "iPhone 17 Pro Max",
    armazenamento: "256GB",
    categoria: "iphone",
    pasta: "iphone-17-pro-max-256gb",
    cores: [
      { nome: "Azul intenso", arquivo: "iphone-17-pro-max-256gb-azul-intenso.jpeg", cor: "#315c9a" },
      { nome: "Laranja cósmico", arquivo: "iphone-17-pro-max-256gb-laranja-cósmico.jpeg", cor: "#d77a3e" },
      { nome: "Prateado", arquivo: "iphone-17-pro-max-256gb-prateado.jpeg", cor: "#d8dce0" }
    ]
  },
  {
    nome: "iPhone 18 Pro Max",
    armazenamento: "256GB",
    categoria: "iphone",
    pasta: "iphone-18-pro-max-256gb",
    cores: [
      { nome: "Bordô", arquivo: "iphone-18-pro-max-256gb-bordô.jpeg", cor: "#762b43" },
      { nome: "Glacial", arquivo: "iphone-18-pro-max-256gb-glacial.jpeg", cor: "#c6dce8" },
      { nome: "Prateado", arquivo: "iphone-18-pro-max-256gb-prateado.jpeg", cor: "#d8dce0" },
      { nome: "Preto", arquivo: "iphone-18-pro-max-256gb-preto.jpeg", cor: "#33373c" }
    ]
  },
  {
    nome: "iPad 11",
    armazenamento: "128GB",
    categoria: "ipad",
    pasta: "ipad-11-128gb",
    cores: [
      { nome: "Amarelo", arquivo: "ipad-11-128gb-amarelo.jpeg", cor: "#e6d18b" },
      { nome: "Azul", arquivo: "ipad-11-128gb-azul.jpeg", cor: "#8bb6dc" },
      { nome: "Prateado", arquivo: "ipad-11-128gb-prateado.jpeg", cor: "#d8dce0" },
      { nome: "Rosa", arquivo: "ipad-11-128gb-rosa.jpeg", cor: "#e5aebc" }
    ]
  }
];

// CAMINHO DAS IMAGENS

function caminhoImagem(produto, cor) {
  return `${PASTA_IMAGENS}/${produto.pasta}/${cor.arquivo}`;
}

// LINK DO WHATSAPP

function linkWhatsApp(mensagem) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(mensagem)}`;
}

// ELEMENTOS DA PÁGINA

const productsGrid = document.getElementById("productsGrid");
const searchInput = document.getElementById("searchInput");
const filterButtons = document.getElementById("filterButtons");
const catalogCount = document.getElementById("catalogCount");
const emptyState = document.getElementById("emptyState");

let filtroAtual = "todos";
let termoBusca = "";

// CRIA OS CÍRCULOS DAS CORES

function criarCores(produto) {
  return produto.cores.map(cor => `
    <span
      class="color-dot"
      title="${cor.nome}"
      style="background:${cor.cor}"
    ></span>
  `).join("");
}

// CRIA UM CARTÃO DE PRODUTO

function criarCard(produto, indice) {
  const primeiraCor = produto.cores[0];
  const imagem = caminhoImagem(produto, primeiraCor);

  return `
    <article class="product-card">

      <div class="product-image">

        <span class="product-category">
          ${produto.categoria === "ipad" ? "iPad" : "iPhone"}
        </span>

        <img
          src="${imagem}"
          alt="${produto.nome} ${primeiraCor.nome}"
          loading="lazy"
          onerror="this.style.display='none'; this.nextElementSibling.style.display='grid';"
        >

        <div class="image-fallback" style="display:none;">▧</div>

      </div>

      <div class="product-content">

        <h3>${produto.nome}</h3>

        <p class="product-storage">
          ${produto.armazenamento} de armazenamento
        </p>

        <div class="product-colors">
          ${criarCores(produto)}
        </div>

        <div class="product-card-footer">

          <span>
            ${produto.cores.length} opções de cores cadastradas
          </span>

          <button class="details-button" data-product="${indice}">
            Ver detalhes ↗
          </button>

        </div>

      </div>

    </article>
  `;
}

// EXIBE OS PRODUTOS CONFORME PESQUISA E FILTRO

function renderizarProdutos() {
  const filtrados = produtos
    .map((produto, indice) => ({
      ...produto,
      indiceOriginal: indice
    }))
    .filter(produto => {

      const correspondeCategoria =
        filtroAtual === "todos" ||
        produto.categoria === filtroAtual;

      const texto =
        `${produto.nome} ${produto.armazenamento}`.toLowerCase();

      const correspondeBusca =
        texto.includes(termoBusca.toLowerCase());

      return correspondeCategoria && correspondeBusca;
    });

  productsGrid.innerHTML = filtrados
    .map(produto =>
      criarCard(produto, produto.indiceOriginal)
    )
    .join("");

  catalogCount.textContent =
    `${filtrados.length} ${
      filtrados.length === 1 ? "modelo" : "modelos"
    } no catálogo`;

  emptyState.hidden = filtrados.length !== 0;
}

// PESQUISA

searchInput.addEventListener("input", event => {
  termoBusca = event.target.value.trim();
  renderizarProdutos();
});

// FILTROS

filterButtons.addEventListener("click", event => {
  const botao = event.target.closest(".filter-button");

  if (!botao) return;

  filtroAtual = botao.dataset.filter;

  document.querySelectorAll(".filter-button").forEach(item => {
    item.classList.toggle("active", item === botao);
  });

  renderizarProdutos();
});

// ELEMENTOS DO MODAL

const modal = document.getElementById("productModal");
const modalTitle = document.getElementById("modalTitle");
const modalStorage = document.getElementById("modalStorage");
const modalImage = document.getElementById("modalImage");
const modalColors = document.getElementById("modalColors");
const modalWhatsapp = document.getElementById("modalWhatsapp");

let produtoSelecionado = null;
let corSelecionada = null;

// ABRE O MODAL

function abrirModal(indice) {
  produtoSelecionado = produtos[indice];
  corSelecionada = produtoSelecionado.cores[0];

  modalTitle.textContent = produtoSelecionado.nome;

  modalStorage.textContent =
    `${produtoSelecionado.armazenamento} de armazenamento`;

  atualizarModal();

  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");

  document.body.style.overflow = "hidden";
}

// ATUALIZA IMAGEM, COR E WHATSAPP

function atualizarModal() {
  if (!produtoSelecionado || !corSelecionada) return;

  modalImage.src = caminhoImagem(
    produtoSelecionado,
    corSelecionada
  );

  modalImage.alt =
    `${produtoSelecionado.nome} - ${corSelecionada.nome}`;

  modalImage.onerror = () => {
    modalImage.alt =
      "Imagem não encontrada. Confira o nome do arquivo.";
  };

  modalColors.innerHTML = produtoSelecionado.cores
    .map((cor, indice) => `
      <button
        class="color-option ${
          cor === corSelecionada ? "active" : ""
        }"
        data-color="${indice}"
      >
        <span
          class="color-dot"
          style="background:${cor.cor}"
        ></span>

        ${cor.nome}
      </button>
    `)
    .join("");

  const mensagem =
    `Olá! Tenho interesse no ${produtoSelecionado.nome} ` +
    `${produtoSelecionado.armazenamento}, na cor ${corSelecionada.nome}. ` +
    `Gostaria de consultar disponibilidade e condições.`;

  modalWhatsapp.href = linkWhatsApp(mensagem);
}

// CLIQUE NOS CARTÕES

productsGrid.addEventListener("click", event => {
  const botao = event.target.closest(".details-button");

  if (!botao) return;

  abrirModal(Number(botao.dataset.product));
});

// SELECIONA COR NO MODAL

modalColors.addEventListener("click", event => {
  const botao = event.target.closest(".color-option");

  if (!botao) return;

  corSelecionada =
    produtoSelecionado.cores[
      Number(botao.dataset.color)
    ];

  atualizarModal();
});

// FECHA MODAL

function fecharModal() {
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");

  document.body.style.overflow = "";
}

document
  .getElementById("modalClose")
  .addEventListener("click", fecharModal);

modal.addEventListener("click", event => {
  if (event.target.hasAttribute("data-close-modal")) {
    fecharModal();
  }
});

document.addEventListener("keydown", event => {
  if (event.key === "Escape") {
    fecharModal();
  }
});

// MENU MOBILE

const menuToggle = document.getElementById("menuToggle");
const navigation = document.getElementById("navigation");

menuToggle.addEventListener("click", () => {
  const aberto = navigation.classList.toggle("open");

  menuToggle.setAttribute("aria-expanded", String(aberto));
});

navigation.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    navigation.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

// WHATSAPP PRINCIPAL

document.getElementById("mainWhatsapp").href = linkWhatsApp(
  "Olá! Conheci a JM iPHONES pelo site e gostaria de informações sobre os aparelhos."
);

// ANO AUTOMÁTICO

document.getElementById("currentYear").textContent =
  new Date().getFullYear();

// INICIALIZAÇÃO

renderizarProdutos();
