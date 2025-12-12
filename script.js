// Sample product data
const products = [
    {
        id: 1,
        name: "Еспресо",
        category: "coffee",
        price: 45,
        description: "Міцна кава зі збалансованим смаком.",
        image: "https://westcupgroup.com/wp-content/uploads/2020/06/1_4FzJWow3qJOV_O-3iKgBOw.jpeg"
    },
    {
        id: 2,
        name: "Американо",
        category: "coffee",
        price: 50,
        description: "Класична кава з гарячою водою.",
        image: "https://nescafe.ru/sites/default/files/styles/text_and_image_paragraph/public/2025-12/shutterstock_2586843145_0.jpg"
    },
    {
        id: 3,
        name: "Капучино",
        category: "coffee",
        price: 65,
        description: "Еспресо з молочною піною.",
        image: "https://images.unsplash.com/photo-1572442388796-11668a67e53d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=735&q=80"
    },
    {
        id: 4,
        name: "Лате",
        category: "coffee",
        price: 70,
        description: "Ніжний смак кави з молоком.",
        image: "https://blog.coffeeok.com.ua/wp-content/uploads/2023/10/kofe_dlya_latte__kak_pravilno_vybrat_1.png"
    },
    {
        id: 5,
        name: "Флет-Уайт",
        category: "coffee",
        price: 75,
        description: "Інтенсивний смак з м'якою молочною текстурою.",
        image: "https://i-coffee.me/wp-content/uploads/2022/03/26a016c7b14865965c65b0f914bee618-680x500-1.jpeg"
    },
    {
        id: 6,
        name: "Раф кава",
        category: "coffee",
        price: 75,
        description: "Ніжна кава з ваніллю та вершками.",
        image: "https://cdn.healthday.in.ua/wp-content/uploads/2023/10/raf-kofe-15-prostyh-receptov-v-domashnih-uslovijah-d3bcbe7.jpg"
    },
    {
        id: 7,
        name: "Зелений чай",
        category: "tea",
        price: 45,
        description: "Освіжаючий зелений чай з жасміном.",
        image: "https://tse2.mm.bing.net/th/id/OIP.MCb-X5xlUN7L-evY8WBpjgHaE8?cb=ucfimg2&ucfimg=1&rs=1&pid=ImgDetMain&o=7&rm=3"
    },
    {
        id: 8,
        name: "Чорний чай",
        category: "tea",
        price: 40,
        description: "Ароматний чорний чай з бергамотом.",
        image: "https://tea.ru/upload/blog/0920/14/2.jpg"
    },
    {
        id: 9,
        name: "Фруктовий чай",
        category: "tea",
        price: 50,
        description: "Насичений смак з фруктовими нотами.",
        image: "https://cs8.pikabu.ru/post_img/2017/11/03/1/1509664619122266502.jpg"
    },
    {
        id: 10,
        name: "Френч-прес 350мл",
        category: "accessory",
        price: 1200,
        description: "Ідеальний для приготування кави вдома.",
        image: "https://tse2.mm.bing.net/th/id/OIP.SlspbxM3fC3lyP80q9sJpgHaHa?cb=ucfimg2&ucfimg=1&rs=1&pid=ImgDetMain&o=7&rm=3"
    },
    {
        id: 11,
        name: "Кавова гуща в пакетиках",
        category: "accessory",
        price: 150,
        description: "Натуральна кавова гуща для обгорток.",
        image: "https://golapravda.blog/wp-content/uploads/2020/02/gp-863.jpg"
    },
    {
        id: 12,
        name: "Набір чашок для еспресо",
        category: "accessory",
        price: 850,
        description: "Елегантний набір з 4 чашок для еспресо.",
        image: "https://www.loftry.com/media/catalog/product/cache/4e6aa2cdbe9593de498115d8f150d5a5/1/6/1608809561-7111_ximor98dxyx69imy.jpeg"
    }
];

// DOM Elements
const productsGrid = document.getElementById('productsGrid');
const cartCountElement = document.getElementById('cartCount');
const searchInput = document.getElementById('searchInput');
const categorySelect = document.getElementById('categorySelect');
const sortSelect = document.getElementById('sortSelect');
const noResultsMessage = document.getElementById('noResultsMessage');

// Cart state
let cartCount = 0;
let cartItems = JSON.parse(localStorage.getItem('cartItems')) || [];

// Initialize the page
document.addEventListener('DOMContentLoaded', () => {
    updateCartCount();
    renderProducts(products);
    setupEventListeners();
});

function setupEventListeners() {
    // Search input
    searchInput.addEventListener('input', applyFilters);

    // Category filter
    categorySelect.addEventListener('change', applyFilters);

    // Sort
    sortSelect.addEventListener('change', applyFilters);

    // Cart click
    document.querySelector('.cart-status').addEventListener('click', showCart);
}

function updateCartCount() {
    cartCount = cartItems.length;
    cartCountElement.textContent = cartCount;
}

function updateCartStorage() {
    localStorage.setItem('cartItems', JSON.stringify(cartItems));
}

function renderProducts(productsToRender) {
    productsGrid.innerHTML = '';

    if (productsToRender.length === 0) {
        noResultsMessage.hidden = false;
        return;
    }

    noResultsMessage.hidden = true;

    productsToRender.forEach(product => {
        const productCard = document.createElement('article');
        productCard.className = 'product-card';

        productCard.innerHTML = `
            <img src="${product.image}" alt="${product.name}" class="product-image" loading="lazy">
            <div class="product-content">
                <h3 class="product-title">${product.name}</h3>
                <span class="product-category">${getCategoryLabel(product.category)}</span>
                <p class="product-description">${product.description}</p>
                <div class="product-footer">
                    <span class="product-price">${product.price} грн</span>
                    <button class="add-to-cart-btn" data-id="${product.id}">
                        Додати в кошик
                    </button>
                </div>
            </div>
        `;

        productsGrid.appendChild(productCard);
    });

    document.querySelectorAll('.add-to-cart-btn').forEach(button => {
        button.addEventListener('click', addToCart);
    });
}

function getCategoryLabel(category) {
    const labels = {
        'coffee': 'Кава',
        'tea': 'Чай',
        'accessory': 'Аксесуар'
    };
    return labels[category] || 'Товар';
}

function applyFilters() {
    const searchTerm = searchInput.value.toLowerCase();
    const selectedCategory = categorySelect.value;
    const sortBy = sortSelect.value;

    let filteredProducts = [...products];

    if (searchTerm) {
        filteredProducts = filteredProducts.filter(product =>
            product.name.toLowerCase().includes(searchTerm) ||
            product.description.toLowerCase().includes(searchTerm)
        );
    }

    if (selectedCategory !== 'all') {
        filteredProducts = filteredProducts.filter(
            product => product.category === selectedCategory
        );
    }

    filteredProducts.sort((a, b) => {
        switch (sortBy) {
            case 'price-asc': return a.price - b.price;
            case 'price-desc': return b.price - a.price;
            case 'name-asc': return a.name.localeCompare(b.name);
            default: return 0;
        }
    });

    renderProducts(filteredProducts);
}

function addToCart(event) {
    const productId = parseInt(event.target.dataset.id);
    const product = products.find(p => p.id === productId);

    if (product) {
        cartItems.push(product);
        updateCartCount();
        updateCartStorage();
        showNotification(`${product.name} додано до кошика`);
    }
}

function showCart() {
    const modal = document.createElement('div');
    modal.className = 'cart-modal';
    modal.innerHTML = `
        <div class="cart-modal-content">
            <h2>Ваш кошик</h2>
            <div class="cart-items" id="cartItemsList">
                ${cartItems.length === 0 ? '<p>Кошик порожній</p>' : ''}
            </div>
            <div class="cart-total">
                Всього: ${cartItems.reduce((sum, item) => sum + item.price, 0)} грн
            </div>
            <div class="cart-actions">
                <button class="btn" id="closeCart">Продовжити покупки</button>
                <button class="btn btn-primary" ${cartItems.length === 0 ? 'disabled' : ''}>Оформити замовлення</button>
            </div>
        </div>
    `;

    document.body.appendChild(modal);

    modal.querySelector('#closeCart').addEventListener('click', () => {
        document.body.removeChild(modal);
    });

    updateCartItemsList(modal);
}

function updateCartItemsList(modal) {
    const cartItemsList = modal ? modal.querySelector('#cartItemsList') : document.querySelector('#cartItemsList');
    if (!cartItemsList) return;

    if (cartItems.length === 0) {
        cartItemsList.innerHTML = '<p>Кошик порожній</p>';
        return;
    }

    const itemsCount = {};
    cartItems.forEach(item => {
        itemsCount[item.id] = (itemsCount[item.id] || 0) + 1;
    });

    const uniqueItems = [...new Set(cartItems.map(item => item.id))]
        .map(id => {
            const item = cartItems.find(i => i.id === id);
            return { ...item, count: itemsCount[id] };
        });

    cartItemsList.innerHTML = uniqueItems.map(item => `
        <div class="cart-item">
            <img src="${item.image}" alt="${item.name}" class="cart-item-image">
            <div class="cart-item-details">
                <h4>${item.name}</h4>
                <p>${item.price} грн x ${item.count} = ${item.price * item.count} грн</p>
            </div>
            <button class="remove-from-cart" data-id="${item.id}">×</button>
        </div>
    `).join('');

    document.querySelectorAll('.remove-from-cart').forEach(button => {
        button.addEventListener('click', (e) => {
            const itemId = parseInt(e.target.dataset.id);
            removeFromCart(itemId);
            updateCartItemsList(modal);
        });
    });
}

function removeFromCart(productId) {
    const index = cartItems.findIndex(item => item.id === productId);
    if (index > -1) {
        cartItems.splice(index, 1);
        updateCartCount();
        updateCartStorage();
        showNotification('Товар видалено з кошика');

        // Оновити модальне вікно, якщо воно відкрите
        const modal = document.querySelector('.cart-modal');
        if (modal) {
            updateCartItemsList(modal);
            // Оновити загальну суму
            const totalElement = modal.querySelector('.cart-total');
            if (totalElement) {
                totalElement.textContent = `Всього: ${cartItems.reduce((sum, item) => sum + item.price, 0)} грн`;
            }
            // Вимкнути кнопку оформлення, якщо кошик порожній
            const checkoutBtn = modal.querySelector('.btn-primary');
            if (checkoutBtn) {
                checkoutBtn.disabled = cartItems.length === 0;
            }
        }
    }
}

function showNotification(message) {
    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.textContent = message;

    notification.style.position = 'fixed';
    notification.style.bottom = '20px';
    notification.style.right = '20px';
    notification.style.backgroundColor = 'var(--accent-color)';
    notification.style.color = 'white';
    notification.style.padding = '12px 24px';
    notification.style.borderRadius = '4px';
    notification.style.boxShadow = '0 4px 8px rgba(0,0,0,0.2)';
    notification.style.zIndex = '1000';
    notification.style.animation = 'slideIn 0.3s ease-out';

    document.body.appendChild(notification);

    setTimeout(() => {
        notification.style.animation = 'fadeOut 0.3s ease-out';
        setTimeout(() => {
            notification.remove();
        }, 300);
    }, 3000);
}

// Add animation keyframes
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from { transform: translateX(100%); opacity: 0; }
        to { transform: translateX(0); opacity: 1; }
    }
    @keyframes fadeOut {
        from { opacity: 1; }
        to { opacity: 0; transform: translateY(10px); }
    }
    .cart-modal {
        position: fixed;
        top: 0;
        left: 0;
        right: 0;
        bottom: 0;
        background-color: rgba(0, 0, 0, 0.7);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 1000;
    }
    .cart-modal-content {
        background-color: var(--surface-color);
        padding: 2rem;
        border-radius: 8px;
        width: 90%;
        max-width: 600px;
        max-height: 90vh;
        overflow-y: auto;
    }
    .cart-item {
        display: flex;
        align-items: center;
        padding: 1rem 0;
        border-bottom: 1px solid var(--border-color);
    }
    .cart-item-image {
        width: 80px;
        height: 80px;
        object-fit: cover;
        border-radius: 4px;
        margin-right: 1rem;
    }
    .cart-item-details {
        flex-grow: 1;
    }
    .remove-from-cart {
        background: none;
        border: none;
        color: var(--error-color);
        font-size: 1.5rem;
        cursor: pointer;
        padding: 0.5rem;
        margin-left: 1rem;
    }
    .cart-actions {
        display: flex;
        justify-content: space-between;
        margin-top: 2rem;
    }
    .btn {
        padding: 0.75rem 1.5rem;
        border: none;
        border-radius: 4px;
        cursor: pointer;
        font-weight: 500;
    }
    .btn-primary {
        background-color: var(--accent-color);
        color: white;
    }
    .btn-primary:disabled {
        opacity: 0.6;
        cursor: not-allowed;
    }
    .cart-total {
        font-size: 1.2rem;
        font-weight: bold;
        margin-top: 1rem;
        text-align: right;
    }
`;
document.head.appendChild(style);