// Auto-asigna un ID numérico a cualquier producto que no lo tenga
products.forEach((prod, index) => {
    prod.id = index + 1;
});

const PAGE_SIZE = 48;
const FEATURED_COUNT = 8;

const FRANCHISE_COLORS = {
    'Zenless Zone Zero': '#F97316',
    'Genshin Impact': '#3B82F6',
    'Honkai Star Rail': '#6366F1',
    'Honkai Impact 3rd': '#8B5CF6',
    'Wuthering Waves': '#0EA5E9',
    'Arknights': '#334155',
    'Arknights Endfield': '#EAB308',
    'Neverness to Everness': '#A855F7',
    'ANIIMO': '#10B981',
    'Girls Frontline': '#D97706',
    'Goddess of Victory: NIKKE': '#EC4899',
    'Blue Archive': '#0284C7',
    'Stella Sora': '#6D28D9',
    'Reverse: 1999': '#B45309',
    'Love and Deepspace': '#F43F5E',
    'Riot Games': '#EF4444'
};

let cart = [];
let currentSelectedProduct = null;
let selectedVariant = null;
let currentFilter = 'Inicio';
let currentSort = 'default';
let visibleLimit = PAGE_SIZE;
let renderedCount = 0;

function getProductSortPrice(product) {
    if (product.variants && product.variants.length > 0) {
        return Math.min(...product.variants.map(v => Number(v.price) || 0));
    }
    return Number(product.price) || 0;
}

function updateSortButtonsUI() {
    const ascBtn = document.getElementById('sort-asc-btn');
    const descBtn = document.getElementById('sort-desc-btn');
    if (ascBtn) ascBtn.classList.toggle('active', currentSort === 'asc');
    if (descBtn) descBtn.classList.toggle('active', currentSort === 'desc');
}

function normalizeText(str) {
    return (str || '')
        .toString()
        .toLowerCase()
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '');
}

function escapeHtml(str) {
    const div = document.createElement('div');
    div.textContent = str;
    return div.innerHTML;
}

function createProductCard(product) {
    const mainImg = product.gallery && product.gallery.length > 0 ? product.gallery[0] : '';

    const priceDisplay = product.variants && product.variants.length > 0
        ? `Desde S/ ${getProductSortPrice(product).toFixed(2)}`
        : `S/ ${(product.price || 0).toFixed(2)}`;

    const card = document.createElement('div');
    card.className = 'product-card';
    card.innerHTML = `
        <img src="${mainImg}" alt="${escapeHtml(product.name)}" loading="lazy" decoding="async">
        <h3>${escapeHtml(product.name)}</h3>
        <div class="price">${priceDisplay}</div>
        <button class="btn-view">Ver Detalles</button>
    `;

    const btn = card.querySelector('.btn-view');
    btn.addEventListener('click', (e) => {
        e.stopPropagation();
        openModal(product.id);
    });
    card.addEventListener('click', () => openModal(product.id));

    return card;
}

function getFranchisesSummary() {
    const counts = {};
    const coverImages = {};

    products.forEach(prod => {
        if (!prod.game) return;
        counts[prod.game] = (counts[prod.game] || 0) + 1;
        if (!coverImages[prod.game] && prod.gallery && prod.gallery.length > 0) {
            coverImages[prod.game] = prod.gallery[0];
        }
    });

    const orderedGames = [];
    const displayLabels = {};

    document.querySelectorAll('.filters .filter-btn').forEach(btn => {
        const onclickAttr = btn.getAttribute('onclick') || '';
        const match = onclickAttr.match(/filterProducts\('([^']+)'\)/);
        if (match && match[1] !== 'Todos') {
            const gameKey = match[1];
            if (!orderedGames.includes(gameKey)) {
                orderedGames.push(gameKey);
                displayLabels[gameKey] = btn.textContent.trim();
            }
        }
    });

    Object.keys(counts).forEach(gameKey => {
        if (!orderedGames.includes(gameKey)) {
            orderedGames.push(gameKey);
            displayLabels[gameKey] = gameKey;
        }
    });

    const active = [];
    const upcoming = [];

    orderedGames.forEach(gameKey => {
        const count = counts[gameKey] || 0;
        const info = {
            game: gameKey,
            label: displayLabels[gameKey] || gameKey,
            count,
            coverImg: coverImages[gameKey] || '',
            color: FRANCHISE_COLORS[gameKey] || '#6366F1'
        };
        if (count > 0) {
            active.push(info);
        } else {
            upcoming.push(info);
        }
    });

    return { active, upcoming };
}

function updateActiveFilterButtons(targetFilter) {
    document.querySelectorAll('.filters .filter-btn').forEach(btn => {
        btn.classList.remove('active');
        const onclickAttr = btn.getAttribute('onclick') || '';
        if (targetFilter === 'Inicio' && onclickAttr.includes('showHomeView')) {
            btn.classList.add('active');
        } else if (targetFilter !== 'Inicio' && onclickAttr.includes(`'${targetFilter}'`)) {
            btn.classList.add('active');
        }
    });
}

function renderHomeView() {
    const homeContainer = document.getElementById('home-view');
    if (!homeContainer) return;

    const { active, upcoming } = getFranchisesSummary();

    const upcomingHTML = upcoming.length > 0
        ? `<div class="upcoming-franchises">
               <span>Próximamente en catálogo:</span>
               ${upcoming.map(u => `<span class="upcoming-pill">${escapeHtml(u.label)}</span>`).join('')}
           </div>`
        : '';

    homeContainer.innerHTML = `
        <div class="home-hero">
            <div class="home-hero-badge">Navegación Rápida • Catálogo Oficial</div>
            <h2>Explora tu franquicia favorita sin saturar tu pantalla</h2>
            <p>Elige un juego abajo o usa el buscador superior para encontrar figuras, peluches, acrílicos y periféricos oficiales. Separa con solo el <strong>10% de reserva</strong> o recibe <strong>10% OFF</strong> con pago completo.</p>
            <div class="home-hero-stats">
                <span><strong>${products.length}</strong> coleccionables</span>
                <span><strong>${active.length}</strong> franquicias activas</span>
                <span>Carga ligera <strong>${PAGE_SIZE} por vista</strong></span>
            </div>
            <div class="home-hero-actions">
                <button class="btn-hero-primary" onclick="filterProducts('Todos', true)">Explorar Todo el Catálogo</button>
                <button class="btn-hero-secondary" onclick="openFaqModal()">Modalidades de Pago & FAQ</button>
            </div>
        </div>

        <div class="home-section">
            <div class="home-section-header">
                <div>
                    <h3>Explora por Franquicia</h3>
                    <p>Selecciona un juego para abrir únicamente su colección</p>
                </div>
            </div>
            <div class="franchise-grid" id="franchise-grid"></div>
            ${upcomingHTML}
        </div>

        <div class="home-section">
            <div class="home-section-header">
                <div>
                    <h3>Novedades y Destacados</h3>
                    <p>Una selección rápida de artículos recientes del catálogo</p>
                </div>
                <button class="btn-link-action" onclick="filterProducts('Todos', true)">Ver los ${products.length} productos →</button>
            </div>
            <div class="product-grid" id="featured-grid"></div>
        </div>
    `;

    const franchiseGrid = document.getElementById('franchise-grid');
    active.forEach(item => {
        const card = document.createElement('button');
        card.type = 'button';
        card.className = 'franchise-card';
        card.innerHTML = `
            <div class="franchise-card-media">
                <img src="${item.coverImg}" alt="${escapeHtml(item.label)}" loading="lazy" decoding="async">
            </div>
            <div class="franchise-card-body">
                <div class="franchise-card-title">
                    <span class="franchise-dot" style="background-color: ${item.color};"></span>
                    <strong>${escapeHtml(item.label)}</strong>
                </div>
                <span class="franchise-count">${item.count} ${item.count === 1 ? 'producto' : 'productos'}</span>
            </div>
        `;
        card.addEventListener('click', () => filterProducts(item.game, true));
        franchiseGrid.appendChild(card);
    });

    const featuredGrid = document.getElementById('featured-grid');
    products.slice(0, FEATURED_COUNT).forEach(prod => {
        featuredGrid.appendChild(createProductCard(prod));
    });
}

function showHomeView() {
    const searchInput = document.getElementById('searchInput');
    if (searchInput && searchInput.value !== '') {
        searchInput.value = '';
    }

    currentFilter = 'Inicio';
    currentSort = 'default';
    visibleLimit = PAGE_SIZE;
    renderedCount = 0;

    updateActiveFilterButtons('Inicio');
    updateSortButtonsUI();

    const homeView = document.getElementById('home-view');
    const catalogView = document.getElementById('catalog-view');
    if (homeView) homeView.style.display = 'block';
    if (catalogView) catalogView.style.display = 'none';
}

function matchesSearch(product, normalizedTerm) {
    if (!normalizedTerm) return true;
    if (normalizeText(product.name).includes(normalizedTerm)) return true;
    if (normalizeText(product.game).includes(normalizedTerm)) return true;
    if (normalizeText(product.desc).includes(normalizedTerm)) return true;
    if (product.variants && product.variants.some(v => normalizeText(v.name).includes(normalizedTerm))) {
        return true;
    }
    return false;
}

function getFilteredProducts() {
    const rawSearch = (document.getElementById('searchInput')?.value || '').trim();
    const normalizedTerm = normalizeText(rawSearch);

    const searchAllGames = currentFilter === 'Todos' || currentFilter === 'Inicio';

    const result = products.filter(prod => {
        if (!searchAllGames && prod.game !== currentFilter) return false;
        return matchesSearch(prod, normalizedTerm);
    });

    if (currentSort === 'asc') {
        result.sort((a, b) => getProductSortPrice(a) - getProductSortPrice(b) || a.id - b.id);
    } else if (currentSort === 'desc') {
        result.sort((a, b) => getProductSortPrice(b) - getProductSortPrice(a) || a.id - b.id);
    }

    return result;
}

function getFilterDisplayTitle() {
    if (currentFilter === 'Todos' || currentFilter === 'Inicio') {
        return 'Todo el Catálogo';
    }
    const btn = Array.from(document.querySelectorAll('.filters .filter-btn')).find(b =>
        (b.getAttribute('onclick') || '').includes(`'${currentFilter}'`)
    );
    return btn ? btn.textContent.trim() : currentFilter;
}

function renderCatalogView(appendOnly = false) {
    const homeView = document.getElementById('home-view');
    const catalogView = document.getElementById('catalog-view');
    const grid = document.getElementById('product-grid');
    const toolbar = document.getElementById('catalog-toolbar');
    const loadMoreContainer = document.getElementById('load-more-container');

    if (homeView) homeView.style.display = 'none';
    if (catalogView) catalogView.style.display = 'block';

    const rawSearch = (document.getElementById('searchInput')?.value || '').trim();
    const filtered = getFilteredProducts();
    const showingCount = Math.min(visibleLimit, filtered.length);

    const searchBadgeHTML = rawSearch
        ? `<span class="active-search-chip">Búsqueda: "${escapeHtml(rawSearch)}" <button type="button" onclick="clearSearch()" title="Limpiar búsqueda">×</button></span>`
        : '';

    const sortLabel = currentSort === 'asc'
        ? 'Menor a Mayor ↑'
        : currentSort === 'desc'
            ? 'Mayor a Menor ↓'
            : '';

    const sortBadgeHTML = sortLabel
        ? `<span class="active-search-chip">Precio: ${sortLabel} <button type="button" onclick="clearPriceSort()" title="Quitar orden de precio">×</button></span>`
        : '';

    toolbar.innerHTML = `
        <div class="catalog-toolbar-left">
            <button type="button" class="btn-back-home" onclick="showHomeView()">← Inicio</button>
            <div class="catalog-heading-group">
                <h2 class="catalog-title">${escapeHtml(getFilterDisplayTitle())}</h2>
                ${searchBadgeHTML}
                ${sortBadgeHTML}
            </div>
        </div>
        <div class="catalog-counter">
            Mostrando <strong>${showingCount}</strong> de <strong>${filtered.length}</strong> productos
        </div>
    `;

    if (filtered.length === 0) {
        grid.innerHTML = '';
        renderedCount = 0;

        const normalizedTerm = normalizeText(rawSearch);
        const globalMatches = rawSearch && currentFilter !== 'Todos' && currentFilter !== 'Inicio'
            ? products.filter(p => matchesSearch(p, normalizedTerm)).length
            : 0;

        const emptyBox = document.createElement('div');
        emptyBox.className = 'catalog-empty-state';

        if (rawSearch) {
            emptyBox.innerHTML = `
                <h3>No encontramos resultados para "${escapeHtml(rawSearch)}"</h3>
                <p>${globalMatches > 0
                    ? `No hay coincidencias dentro de ${escapeHtml(getFilterDisplayTitle())}, pero encontramos productos en otras franquicias.`
                    : 'Prueba con otro nombre de personaje, serie o tipo de producto (ej. peluche, acrílico, figura).'}</p>
                <div class="empty-state-actions">
                    ${globalMatches > 0
                        ? `<button type="button" class="btn-hero-primary" onclick="searchInAllCatalog()">Ver ${globalMatches} coincidencias en todo el catálogo</button>`
                        : ''}
                    <button type="button" class="btn-hero-secondary" onclick="clearSearch()">Limpiar búsqueda</button>
                </div>
            `;
        } else {
            emptyBox.innerHTML = `
                <h3>Próximamente en ${escapeHtml(getFilterDisplayTitle())}</h3>
                <p>Aún no hemos publicado coleccionables en esta categoría. Si buscas un artículo específico de esta franquicia, escríbenos para cotizarlo.</p>
                <div class="empty-state-actions">
                    <button type="button" class="btn-hero-primary" onclick="showHomeView()">Volver al Inicio</button>
                </div>
            `;
        }

        grid.appendChild(emptyBox);
        loadMoreContainer.innerHTML = '';
        return;
    }

    if (!appendOnly) {
        grid.innerHTML = '';
        renderedCount = 0;
    }

    const slice = filtered.slice(renderedCount, showingCount);
    const fragment = document.createDocumentFragment();
    slice.forEach(product => {
        fragment.appendChild(createProductCard(product));
    });
    grid.appendChild(fragment);
    renderedCount = showingCount;

    if (showingCount < filtered.length) {
        const remaining = filtered.length - showingCount;
        const nextStep = Math.min(PAGE_SIZE, remaining);
        loadMoreContainer.innerHTML = `
            <button type="button" class="btn-load-more" onclick="loadMoreProducts()">
                Ver más productos (+${nextStep} de ${remaining} restantes)
            </button>
        `;
    } else {
        loadMoreContainer.innerHTML = '';
    }
}

function loadMoreProducts() {
    visibleLimit += PAGE_SIZE;
    renderCatalogView(true);
}

function renderProducts(filter = 'Todos') {
    filterProducts(filter, false);
}

function filterProducts(gameName, shouldScroll = false) {
    currentFilter = gameName;
    visibleLimit = PAGE_SIZE;
    renderedCount = 0;

    updateActiveFilterButtons(gameName);
    renderCatalogView(false);

    if (shouldScroll) {
        const scrollTarget = document.getElementById('sort-controls') || document.querySelector('.filters');
        if (scrollTarget) {
            scrollTarget.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    }
}

function togglePriceSort(direction) {
    currentSort = currentSort === direction ? 'default' : direction;
    visibleLimit = PAGE_SIZE;
    renderedCount = 0;
    updateSortButtonsUI();

    if (currentFilter === 'Inicio') {
        if (currentSort !== 'default') {
            currentFilter = 'Todos';
            updateActiveFilterButtons('Todos');
            renderCatalogView(false);
        } else {
            filterCatalog();
        }
        return;
    }

    renderCatalogView(false);
}

function clearPriceSort() {
    currentSort = 'default';
    visibleLimit = PAGE_SIZE;
    renderedCount = 0;
    updateSortButtonsUI();
    renderCatalogView(false);
}

function filterCatalog() {
    const rawSearch = (document.getElementById('searchInput')?.value || '').trim();
    visibleLimit = PAGE_SIZE;
    renderedCount = 0;

    if (rawSearch === '' && currentFilter === 'Inicio') {
        showHomeView();
        return;
    }

    if (currentFilter === 'Inicio') {
        updateActiveFilterButtons('Todos');
    }

    renderCatalogView(false);
}

function clearSearch() {
    const searchInput = document.getElementById('searchInput');
    if (searchInput) {
        searchInput.value = '';
    }
    filterCatalog();
}

function searchInAllCatalog() {
    currentFilter = 'Todos';
    visibleLimit = PAGE_SIZE;
    renderedCount = 0;
    updateActiveFilterButtons('Todos');
    renderCatalogView(false);
}

function openFaqModal() {
    document.getElementById('faq-modal').style.display = 'flex';
}

function closeModal(modalId) {
    document.getElementById(modalId).style.display = 'none';
}

function openModal(id) {
    currentSelectedProduct = products.find(p => p.id === id);
    if (!currentSelectedProduct) return;

    document.getElementById('modal-title').innerText = currentSelectedProduct.name;
    document.getElementById('modal-desc').innerText = currentSelectedProduct.desc;

    const variantsContainer = document.getElementById('modal-variants-container');
    variantsContainer.innerHTML = '';

    if (currentSelectedProduct.variants && currentSelectedProduct.variants.length > 0) {
        selectedVariant = currentSelectedProduct.variants[0];
        document.getElementById('modal-price').innerText = selectedVariant.price.toFixed(2);

        let selectHTML = `<label style="font-weight:bold; display:block; margin-bottom:5px;">Selecciona Opción:</label>`;
        selectHTML += `<select id="variant-select" onchange="changeVariant()" style="width:100%; padding:0.5rem; border:2px solid #000; font-size:0.9rem; margin-bottom: 1rem;">`;

        currentSelectedProduct.variants.forEach((v, index) => {
            selectHTML += `<option value="${index}">${v.name} - S/ ${v.price.toFixed(2)}</option>`;
        });

        selectHTML += `</select>`;
        variantsContainer.innerHTML = selectHTML;
    } else {
        selectedVariant = null;
        document.getElementById('modal-price').innerText = currentSelectedProduct.price.toFixed(2);
    }

    const gallery = currentSelectedProduct.gallery || [];
    const mainImg = document.getElementById('modal-img');
    const thumbnailsContainer = document.getElementById('modal-thumbnails');

    mainImg.src = gallery[0] || '';
    thumbnailsContainer.innerHTML = '';

    if (gallery.length > 1) {
        gallery.forEach((imgUrl, index) => {
            const thumb = document.createElement('img');
            thumb.src = imgUrl;
            thumb.style.width = '50px';
            thumb.style.height = '50px';
            thumb.style.objectFit = 'cover';
            thumb.style.cursor = 'pointer';
            thumb.style.border = index === 0 ? '2px solid #000' : '1px solid #ccc';

            thumb.onclick = () => {
                mainImg.src = imgUrl;
                Array.from(thumbnailsContainer.children).forEach(t => t.style.border = '1px solid #ccc');
                thumb.style.border = '2px solid #000';
            };

            thumbnailsContainer.appendChild(thumb);
        });
    }

    document.getElementById('modal-add-btn').onclick = () => {
        addToCartWithVariant(currentSelectedProduct, selectedVariant);
        closeModal('product-modal');
    };

    document.getElementById('product-modal').style.display = 'flex';
}

function changeVariant() {
    const index = document.getElementById('variant-select').value;
    selectedVariant = currentSelectedProduct.variants[index];
    document.getElementById('modal-price').innerText = selectedVariant.price.toFixed(2);
}

function addToCartWithVariant(product, variant) {
    const itemPrice = variant ? variant.price : product.price;
    const itemName = variant ? `${product.name} (${variant.name})` : product.name;
    const itemId = variant ? `${product.id}-${variant.name}` : String(product.id);

    const existing = cart.find(item => String(item.cartId) === itemId);

    if (existing) {
        existing.quantity += 1;
    } else {
        cart.push({
            cartId: itemId,
            id: product.id,
            name: itemName,
            price: itemPrice,
            quantity: 1
        });
    }
    updateCartUI();
}

function removeFromCart(cartId) {
    cart = cart.filter(item => String(item.cartId) !== String(cartId));
    updateCartUI();
}

function updateCartUI() {
    const cartItemsContainer = document.getElementById('cart-items');
    cartItemsContainer.innerHTML = '';

    if (cart.length === 0) {
        cartItemsContainer.innerHTML = '<p style="color:#777; text-align:center;">El carrito está vacío</p>';
    } else {
        cart.forEach(item => {
            const el = document.createElement('div');
            el.className = 'cart-item';
            el.innerHTML = `
                <span>${item.quantity}x ${escapeHtml(item.name)}</span>
                <span>S/ ${(item.price * item.quantity).toFixed(2)} <button type="button" style="margin-left:10px; cursor:pointer; background:none; border:none; color:red; font-weight:bold;">X</button></span>
            `;
            el.querySelector('button').addEventListener('click', () => removeFromCart(item.cartId));
            cartItemsContainer.appendChild(el);
        });
    }
    updateCartTotals();
}

function updateCartTotals() {
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    document.getElementById('cart-total').innerText = subtotal.toFixed(2);

    const paymentType = document.querySelector('input[name="paymentType"]:checked').value;
    let depositAmount = 0;

    if (paymentType === 'advance') {
        depositAmount = subtotal * 0.10;
    } else if (paymentType === 'full') {
        depositAmount = subtotal * 0.90;
    }

    document.getElementById('deposit-amount').innerText = depositAmount.toFixed(2);
}

function sendToWhatsApp() {
    if (cart.length === 0) {
        alert('Tu carrito está vacío. Agrega productos para continuar.');
        return;
    }

    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const paymentType = document.querySelector('input[name="paymentType"]:checked').value;

    let text = `¡Hola! Me gustaría registrar la siguiente orden:\n\n`;

    cart.forEach(item => {
        text += `▪️ ${item.quantity}x ${item.name} (S/ ${(item.price * item.quantity).toFixed(2)})\n`;
    });

    text += `\n*Subtotal regular del catálogo:* S/ ${subtotal.toFixed(2)}\n\n`;

    if (paymentType === 'advance') {
        text += `*Modalidad Seleccionada:* Reserva Estándar (10%) 📦\n`;
        text += `*Monto de reserva a transferir hoy:* S/ ${(subtotal * 0.10).toFixed(2)}\n`;
        text += `*Saldo pendiente contra entrega (90%):* S/ ${(subtotal * 0.90).toFixed(2)}\n`;
    } else if (paymentType === 'full') {
        text += `*Modalidad Seleccionada:* Pago Completo Preventa 🚀\n`;
        text += `(Aplica 10% de Descuento Preventa)\n\n`;
        text += `*Total a Transferir hoy:* S/ ${(subtotal * 0.90).toFixed(2)}\n`;
    }

    text += `\nPor favor, confírmame los datos de Yape/Plin/Otro para realizar el abono.`;

    const phoneNumber = '51901991187';
    const encodedText = encodeURIComponent(text);
    window.open(`https://wa.me/${phoneNumber}?text=${encodedText}`, '_blank');
}

// Inicializa la tienda en la Página Principal sin saturar el catálogo
renderHomeView();
showHomeView();
