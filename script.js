// DATI - Categorie
const categories = [
    { id: 1, name: 'Computer Fissi', icon: '<img src="img/img1.jpg" alt="Computer Fissi">' },
    { id: 2, name: 'Computer Portatili', icon: '<img src="img/img2.jpg" alt="Computer Portatili">' },
    { id: 3, name: 'Smartphone', icon: '<img src="img/img3.jpg" alt="Smartphone">' },
    { id: 4, name: 'Monitor', icon: '<img src="img/img4.jpg" alt="Monitor">' }
];

//TODO: fare questo dopo
// DATI - Prodotti
let products = [
    // Computer Fissi
    { id: 1, categoryId: 1, name: 'PC Gaming Pro', price: 1299, promo: 'OFFERTA', icon: '<img src="img/img5.png" alt="Computer Fissi">', description: 'Potente PC da gaming con processore Intel i7, 16GB RAM, RTX 3070, SSD 1TB. Perfetto per giocare in 4K.' },
    { id: 2, categoryId: 1, name: 'PC Office Plus', price: 699, promo: '', icon: '<img src="img/img5.png" alt="Computer Fissi">', description: 'Computer ideale per ufficio con processore Intel i5, 8GB RAM, SSD 512GB. Silenzioso ed efficiente.' },
    { id: 3, categoryId: 1, name: 'Workstation Pro', price: 1899, promo: '', icon: '<img src="img/img5.png" alt="Computer Fissi">', description: 'Workstation professionale per rendering e video editing. Intel Xeon, 32GB RAM, Quadro RTX.' },
    { id: 4, categoryId: 1, name: 'PC Mini Compact', price: 449, promo: 'NUOVO', icon: '<img src="img/img5.png" alt="Computer Fissi">', description: 'Mini PC compatto ma potente. Intel i3, 8GB RAM, SSD 256GB. Perfetto per spazi ridotti.' },
    { id: 5, categoryId: 1, name: 'PC Home Basic', price: 399, promo: '', icon: '<img src="img/img5.png" alt="Computer Fissi">', description: 'Computer base per navigazione e multimedia. AMD Ryzen 3, 8GB RAM, HDD 1TB.' },
    // Computer Portatili
    { id: 6, categoryId: 2, name: 'Laptop Gaming X1', price: 1599, promo: 'OFFERTA', icon: '<img src="img/img6.png" alt="Computer Portatili">', description: 'Laptop da gaming con schermo 15.6" 144Hz, RTX 3060, Intel i7, 16GB RAM. Prestazioni massime.' },
    { id: 7, categoryId: 2, name: 'Ultrabook Pro', price: 1299, promo: '', icon: '<img src="img/img6.png" alt="Computer Portatili">', description: 'Ultrabook sottile e leggero. 13" Full HD, Intel i5, 16GB RAM, SSD 512GB. Autonomia 12 ore.' },
    { id: 8, categoryId: 2, name: 'Notebook Student', price: 549, promo: 'NUOVO', icon: '<img src="img/img6.png" alt="Computer Portatili">', description: 'Perfetto per studenti. 14" HD, Intel i3, 8GB RAM, SSD 256GB. Leggero e conveniente.' },
    { id: 9, categoryId: 2, name: 'Laptop Business', price: 899, promo: '', icon: '<img src="img/img6.png" alt="Computer Portatili">', description: 'Laptop professionale per il business. 14" Full HD, Intel i5, 16GB RAM, SSD 512GB.' },
    { id: 10, categoryId: 2, name: 'Chromebook Plus', price: 399, promo: '', icon: '<img src="img/img6.png" alt="Computer Portatili">', description: 'Chromebook veloce e sicuro. 14" HD, 4GB RAM, 64GB storage. Ideale per cloud.' },

    // Smartphone
    { id: 11, categoryId: 3, name: 'SmartPhone Pro Max', price: 1199, promo: 'OFFERTA', icon: '<img src="img/img7.jpg" alt="Smartphone">', description: 'Smartphone top di gamma. Display 6.7" OLED, 256GB, fotocamera 108MP, 5G, batteria 5000mAh.' },
    { id: 12, categoryId: 3, name: 'Phone X Premium', price: 899, promo: '', icon: '<img src="img/img7.jpg" alt="Smartphone">', description: 'Ottimo smartphone premium. 6.5" AMOLED, 128GB, tripla fotocamera, 5G, ricarica rapida.' },
    { id: 13, categoryId: 3, name: 'Smart Basic', price: 299, promo: 'NUOVO', icon: '<img src="img/img7.jpg" alt="Smartphone">', description: 'Smartphone economico ma completo. 6.1" LCD, 64GB, doppia fotocamera, 4G.' },
    { id: 14, categoryId: 3, name: 'Phone Gaming', price: 799, promo: '', icon: '<img src="img/img7.jpg" alt="Smartphone">', description: 'Smartphone per gaming. Display 120Hz, 256GB, processore gaming, sistema di raffreddamento.' },
    { id: 15, categoryId: 3, name: 'Compact Phone', price: 599, promo: '', icon: '<img src="img/img7.jpg" alt="Smartphone">', description: 'Smartphone compatto. 5.8" OLED, 128GB, ottima fotocamera, design tascabile.' },

    // Monitor
    { id: 16, categoryId: 4, name: 'Monitor Gaming 27"', price: 399, promo: 'OFFERTA', icon: '🖵', description: 'Monitor gaming 27" QHD 165Hz, 1ms, G-Sync, HDR. Perfetto per il gaming competitivo.' },
    { id: 17, categoryId: 4, name: 'Monitor 4K 32"', price: 599, promo: '', icon: '🖵', description: 'Monitor 4K UHD 32", IPS, HDR10, 99% sRGB. Ideale per foto e video editing.' },
    { id: 18, categoryId: 4, name: 'Monitor Office 24"', price: 179, promo: 'NUOVO', icon: '🖵', description: 'Monitor Full HD 24" per ufficio. IPS, flicker-free, filtro luce blu.' },
    { id: 19, categoryId: 4, name: 'Ultrawide 34"', price: 499, promo: '', icon: '🖵', description: 'Monitor ultrawide 34" curvo, UWQHD, 100Hz. Massima produttività e immersione.' },
    { id: 20, categoryId: 4, name: 'Monitor Portable 15"', price: 249, promo: '', icon: '🖵', description: 'Monitor portatile 15" Full HD, USB-C, sottile. Perfetto per lavorare ovunque.' }
];

// DATI - Carrello
let cart = [];

// Slider - funziona ma non so bene come
//let currentSlide = 0;
//let slides; // definita dopo

function changeSlide(direction) {
    slides = document.querySelectorAll('.slide'); //ricarico sempre perchè non so se funziona
    slides[currentSlide].classList.remove('active');
    currentSlide = (currentSlide + direction + slides.length) % slides.length;
    slides[currentSlide].classList.add('active');
}

// Auto-slide ogni 5 secondi
setInterval(function() {
    changeSlide(1);
}, 5000);

// Mostra le categorie
function showCategories() {
    document.getElementById('slider').classList.remove('hidden');
    document.getElementById('categoriesSection').classList.remove('hidden');
    document.getElementById('productsSection').classList.add('hidden');
    document.getElementById('productDetail').classList.add('hidden');
}

// Mostra i prodotti di una categoria
function showProducts(categoryId) {
    let category = categories.find(function(c) {
        return c.id === categoryId;
    });
    
    let categoryTitle = document.getElementById('categoryTitle');
    categoryTitle.textContent = category.name;

    // filter dei prodotti
    let filteredProducts = [];
    for (let j = 0; j < products.length; j++) {
        if (products[j].categoryId === categoryId) {
            filteredProducts.push(products[j]);
        }
    }

    const productsGrid = document.getElementById('productsGrid');
    productsGrid.innerHTML = '';

    for (let i = 0; i < filteredProducts.length; i++) {
        let product = filteredProducts[i];
        let card = document.createElement('div');
        card.className = 'card';
        
        let promoBadgeHTML = '';
        if (product.promo) {
            promoBadgeHTML = `<div class="promo-badge">${product.promo}</div>`;
        } else {
            promoBadgeHTML = '';
        }
        
        let cardHTML = `
                    <div class="card-image">${product.icon}</div>
                    ${promoBadgeHTML}
                    <div class="card-title">${product.name}</div>
                    <div class="card-price">€${product.price}</div>
                    <button class="btn-add-cart" onclick="addToCart(${product.id}, event)">Aggiungi 🛒</button>
                `;
        
        card.innerHTML = cardHTML;

        // Click sulla card per vedere il dettaglio
        card.addEventListener('click', function(event) {
            if (!event.target.classList.contains('btn-add-cart')) {
                showProductDetail(product.id);
            }
        });

        productsGrid.appendChild(card);
    }

    // nasconde e mostra elementi
    document.getElementById('slider').classList.add('hidden');
    document.getElementById('categoriesSection').classList.add('hidden');
    document.getElementById('productsSection').classList.remove('hidden');
    document.getElementById('productDetail').classList.add('hidden');
    // riporto lo slider a 0
    currentSlide = 0;
}

// Mostra dettaglio prodotto
function showProductDetail(productId) {
    const product = products.find(p => p.id === productId);
    const detailDiv = document.getElementById('productDetail');

    let promoBadgeHTML = '';
    if (product.promo) {
        promoBadgeHTML = `<div class="promo-badge">${product.promo}</div>`;
    } else {
        promoBadgeHTML = '';
    }

    detailDiv.innerHTML = `
                <div class="detail-content">
                    <div class="detail-image">${product.icon}</div>
                    <div class="detail-info">
                        <h2>${product.name}</h2>
                        ${promoBadgeHTML}
                        <p>${product.description}</p>
                        <div class="card-price">€${product.price}</div>
                        <br>
                        <button class="btn-add-cart" onclick="addToCart(${product.id}, event)">Aggiungi al carrello 🛒</button>
                        <button class="btn-close-detail" onclick="closeProductDetail()">Chiudi</button>
                    </div>
                </div>
            `;

    detailDiv.classList.remove('hidden');
}

// Chiudi dettaglio prodotto
function closeProductDetail() {
    document.getElementById('productDetail').classList.add('hidden');
}

// Aggiungi al carrello
function addToCart(productId, event) {
    if (event) {
        event.stopPropagation();
    }

    const product = products.find(p => p.id === productId);
    cart.push(product);
    updateCartDisplay();
    alert(`${product.name} aggiunto al carrello! 🥳`);
}

// Aggiorna visualizzazione carrello - IMPORTANTE
function updateCartDisplay() {
    let cnt = document.getElementById('cartCount');
    cnt.textContent = cart.length;

    let cartDiv = document.getElementById('cartItems');

    if (cart.length === 0) {
        cartDiv.innerHTML = '<div class="empty-cart">Il carrello è vuoto</div>';
        return;
    }

    cartDiv.innerHTML = '';
    for (let i = 0; i < cart.length; i++) {
        let x = cart[i]; // x = prodotto
        let el = document.createElement('div');
        el.className = 'cart-item';
        let htmlStr = `
                    <div class="cart-item-code">Codice: PROD-${x.id}</div>
                    <div class="cart-item-name">${x.name}</div>
                    <div class="cart-item-price">€${x.price}</div>
                `;
        el.innerHTML = htmlStr;
        cartDiv.appendChild(el);
    }
}

// Toggle carrello
function toggleCart() {
    const sidebar = document.getElementById('cartSidebar');
    const overlay = document.getElementById('overlay');

    sidebar.classList.toggle('open');
    overlay.classList.toggle('active');
}

// Vai alla cassa - DA FINIRE DOPO
function goToCheckout() {
    let total = 0;
    // calcolo il totale
    for (let idx = 0; idx < cart.length; idx++) {
        total = total + cart[idx].price;
    }
    // forse uso reduce? boh, così funziona comunque
    alert('Funzione checkout non implementata. Totale carrello: €' + total);
}

// Inizializza le categorie
function initCategories() {
    const categoriesGrid = document.getElementById('categoriesGrid');

    for (let i = 0; i < categories.length; i++) {
        const category = categories[i];
        const card = document.createElement('div');
        card.className = 'card';
        card.onclick = function() {
            showProducts(category.id);
        };
        card.innerHTML = `
                    <div class="card-image">${category.icon}</div>
                    <div class="card-title">${category.name}</div>
                `;
        categoriesGrid.appendChild(card);
    }
}

// Avvia l'applicazione
initCategories();