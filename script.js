
// ==========================================
// LIVORNO PIZZARIA - CONFIGURAÇÕES
// ==========================================

// IMPORTANTE: colocar aqui o WhatsApp oficial da pizzaria.
// Formato: 55 + DDD + número, somente números.
const WHATSAPP_NUMBER = "5546999999999";

// ==========================================
// CARDÁPIO
// Produtos e preços abaixo são demonstrativos.
// Substituir pelos dados oficiais da Livorno.
// ==========================================

const products = [
  {
    id: 1,
    name: "Calabresa",
    category: "Tradicionais",
    description: "Mussarela, calabresa, cebola e orégano.",
    price: 49.90,
    image: "https://images.unsplash.com/photo-1571407970349-bc81e7e96d47?w=600&q=85"
  },
  {
    id: 2,
    name: "Mussarela",
    category: "Tradicionais",
    description: "Mussarela especial, tomate e orégano.",
    price: 46.90,
    image: "https://images.unsplash.com/photo-1579751626657-72bc17010498?w=600&q=85"
  },
  {
    id: 3,
    name: "Frango com Catupiry",
    category: "Especiais",
    description: "Frango desfiado, catupiry e mussarela.",
    price: 54.90,
    image: "https://images.unsplash.com/photo-1593560708920-61dd98c46a4e?w=600&q=85"
  },
  {
    id: 4,
    name: "Quatro Queijos",
    category: "Especiais",
    description: "Uma combinação deliciosa de quatro queijos.",
    price: 56.90,
    image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=600&q=85"
  },
  {
    id: 5,
    name: "Pepperoni",
    category: "Especiais",
    description: "Pepperoni especial, mussarela e molho.",
    price: 57.90,
    image: "https://images.unsplash.com/photo-1628840042765-356cda07504e?w=600&q=85"
  },
  {
    id: 6,
    name: "Chocolate",
    category: "Doces",
    description: "Chocolate cremoso com muito sabor.",
    price: 49.90,
    image: "https://images.unsplash.com/photo-1573821663912-569905455b1c?w=600&q=85"
  }
];

// ==========================================
// CARRINHO
// ==========================================

let cart = [];

const money = value => value.toLocaleString("pt-BR", {
  style: "currency",
  currency: "BRL"
});

// ==========================================
// MOSTRAR PRODUTOS
// ==========================================

function renderProducts(category = "Todas") {
  const container = document.getElementById("products");

  const filtered = category === "Todas"
    ? products
    : products.filter(product => product.category === category);

  container.innerHTML = filtered.map(product => `
    <article class="product-card">
      <img
        class="product-image"
        src="${product.image}"
        alt="${product.name}"
        loading="lazy"
      >

      <div class="product-info">
        <h3>${product.name}</h3>
        <p>${product.description}</p>

        <div class="product-bottom">
          <span class="product-price">${money(product.price)}</span>
          <button class="add-button" onclick="addToCart(${product.id})">
            + ADICIONAR
          </button>
        </div>
      </div>
    </article>
  `).join("");
}

// ==========================================
// FILTROS DO CARDÁPIO
// ==========================================

document.querySelectorAll(".category").forEach(button => {
  button.addEventListener("click", () => {
    document.querySelector(".category.active")
      ?.classList.remove("active");

    button.classList.add("active");

    renderProducts(button.dataset.category);
  });
});

// ==========================================
// ADICIONAR AO CARRINHO
// ==========================================

function addToCart(id) {
  const product = products.find(item => item.id === id);

  if (!product) return;

  const existing = cart.find(item => item.id === id);

  if (existing) {
    existing.quantity++;
  } else {
    cart.push({
      ...product,
      quantity: 1
    });
  }

  updateCart();

  const button = document.querySelector(
    `.product-card button[onclick="addToCart(${id})"]`
  );

  if (button) {
    button.textContent = "ADICIONADO ✓";

    setTimeout(() => {
      button.textContent = "+ ADICIONAR";
    }, 900);
  }
}

// ==========================================
// ALTERAR QUANTIDADE
// ==========================================

function changeQuantity(id, change) {
  const item = cart.find(product => product.id === id);

  if (!item) return;

  item.quantity += change;

  if (item.quantity <= 0) {
    cart = cart.filter(product => product.id !== id);
  }

  updateCart();
}

// ==========================================
// ATUALIZAR CARRINHO
// ==========================================

function updateCart() {
  const count = cart.reduce(
    (total, item) => total + item.quantity, 0
  );

  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity, 0
  );

  document.getElementById("cart-count").textContent = count;
  document.getElementById("floating-count").textContent = count;
  document.getElementById("cart-total").textContent = money(total);

  const container = document.getElementById("cart-items");

  if (cart.length === 0) {
    container.innerHTML = `
      <p class="empty-cart">Seu carrinho está vazio. 🍕</p>
    `;
    return;
  }

  container.innerHTML = cart.map(item => `
    <div class="cart-item">
      <div>
        <strong>${item.name}</strong>
        <small>${money(item.price * item.quantity)}</small>
      </div>

      <div class="quantity">
        <button onclick="changeQuantity(${item.id}, -1)">−</button>
        <span>${item.quantity}</span>
        <button onclick="changeQuantity(${item.id}, 1)">+</button>
      </div>
    </div>
  `).join("");
}

// ==========================================
// ABRIR E FECHAR CARRINHO
// ==========================================

function openCart() {
  document.getElementById("cart-modal").classList.add("show");
}

function closeCart() {
  document.getElementById("cart-modal").classList.remove("show");
}

document.getElementById("cart-modal").addEventListener("click", event => {
  if (event.target.id === "cart-modal") {
    closeCart();
  }
});

document.addEventListener("keydown", event => {
  if (event.key === "Escape") closeCart();
});

// ==========================================
// FINALIZAR PEDIDO PELO WHATSAPP
// ==========================================

function checkout() {
  if (cart.length === 0) {
    alert("Adicione pelo menos um produto ao carrinho!");
    return;
  }

  if (
    WHATSAPP_NUMBER === "5546999999999" ||
    !/^55\d{10,11}$/.test(WHATSAPP_NUMBER)
  ) {
    alert("O WhatsApp da pizzaria ainda precisa ser configurado.");
    return;
  }

  const name = prompt("Qual é o seu nome?");

  if (!name || !name.trim()) return;

  const address = prompt("Informe o endereço para entrega ou escreva RETIRADA:");

  if (!address || !address.trim()) return;

  const payment = prompt(
    "Qual será a forma de pagamento?\n\n1 - Pix\n2 - Dinheiro\n3 - Cartão"
  );

  if (!payment || !payment.trim()) return;

  const paymentOptions = {
    "1": "Pix",
    "2": "Dinheiro",
    "3": "Cartão"
  };

  const paymentMethod = paymentOptions[payment.trim()];

  if (!paymentMethod) {
    alert("Escolha uma opção válida de pagamento.");
    return;
  }

  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity, 0
  );

  let message = `🍕 *NOVO PEDIDO - LIVORNO PIZZARIA*\n\n`;

  message += `👤 *Cliente:* ${name.trim()}\n`;
  message += `📍 *Endereço:* ${address.trim()}\n\n`;
  message += `🛒 *ITENS DO PEDIDO:*\n`;

  cart.forEach(item => {
    message += `\n${item.quantity}x ${item.name}`;
    message += `\nSubtotal: ${money(item.price * item.quantity)}\n`;
  });

  message += `\n💰 *TOTAL: ${money(total)}*\n`;
  message += `💳 *Pagamento:* ${paymentMethod}\n\n`;
  message += `Aguardo a confirmação do meu pedido! ❤️`;

  const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

  window.open(url, "_blank");
}

// ==========================================
// INICIALIZAÇÃO
// ==========================================

renderProducts();
updateCart();

