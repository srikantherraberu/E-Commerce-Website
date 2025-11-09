// Sample products data with categories and variants (Prices in INR)
const products = [
    {
        id: 1,
        name: "Wireless Headphones",
        description: "Premium noise-cancelling wireless headphones with 30-hour battery life",
        price: 16599,
        image: "images/wireless-headphones.jpg",
        category: "Audio",
        variants: { color: ["Black", "White", "Blue"] }
    },
    {
        id: 2,
        name: "Smart Watch",
        description: "Fitness tracker with heart rate monitor and GPS",
        price: 24999,
        image: "images/smart-watch.jpg",
        category: "Wearables",
        variants: { size: ["40mm", "44mm"], color: ["Black", "Silver", "Rose Gold"] }
    },
    {
        id: 3,
        name: "Laptop Stand",
        description: "Ergonomic aluminum laptop stand for better posture",
        price: 4149,
        image: "images/laptopstand.jpg",
        category: "Accessories",
        variants: { color: ["Silver", "Black", "Space Gray"] }
    },
    {
        id: 4,
        name: "Wireless Mouse",
        description: "Ergonomic wireless mouse with precision tracking",
        price: 2499,
        image: "images/wireless-mouse.jpg",
        category: "Accessories",
        variants: { color: ["Black", "White", "Pink"] }
    },
    {
        id: 5,
        name: "USB-C Hub",
        description: "7-in-1 USB-C hub with HDMI, USB 3.0, and SD card reader",
        price: 3319,
        image: "images/usb-c.jpg",
        category: "Accessories",
        variants: { color: ["Silver", "Black"] }
    },
    {
        id: 6,
        name: "Mechanical Keyboard",
        description: "RGB backlit mechanical keyboard with blue switches",
        price: 7469,
        image: "images/keyboard.jpg",
        category: "Accessories",
        variants: { size: ["60%", "87%", "100%"], color: ["Black", "White"] }
    },
    {
        id: 7,
        name: "Webcam HD",
        description: "1080p HD webcam with built-in microphone",
        price: 6639,
        image: "images/webcam.jpg",
        category: "Accessories",
        variants: { color: ["Black", "Silver"] }
    },
    {
        id: 8,
        name: "Desk Lamp",
        description: "LED desk lamp with adjustable brightness and color temperature",
        price: 4979,
        image: "images/desklamp.jpg",
        category: "Accessories",
        variants: { color: ["White", "Black", "Wood"] }
    },
    {
        id: 9,
        name: "Bluetooth Speaker",
        description: "Portable waterproof speaker with 360° sound",
        price: 10789,
        image: "images/bluetooth-speaker.jpg",
        category: "Audio",
        variants: { color: ["Black", "Blue", "Red"] }
    },
    {
        id: 10,
        name: "Gaming Mouse",
        description: "High-precision gaming mouse with RGB lighting",
        price: 5809,
        image: "images/gaming-mouse.jpg",
        category: "Gaming",
        variants: { color: ["Black", "White", "RGB"] }
    },
    {
        id: 11,
        name: "Gaming Keyboard",
        description: "Mechanical gaming keyboard with customizable RGB",
        price: 12449,
        image: "images/gaming-keyboard.jpg",
        category: "Gaming",
        variants: { size: ["87%", "100%"], color: ["Black", "White"] }
    },
    {
        id: 12,
        name: "Monitor 27\"",
        description: "4K UHD monitor with HDR support",
        price: 33199,
        image: "images/monitor.jpg",
        category: "Displays",
        variants: { size: ["27\"", "32\""] }
    },
    {
        id: 13,
        name: "Tablet Stand",
        description: "Adjustable stand for tablets and phones",
        price: 2074,
        image: "images/tablet-stand.jpg",
        category: "Accessories",
        variants: { color: ["Silver", "Black", "Gold"] }
    },
    {
        id: 14,
        name: "Wireless Earbuds",
        description: "True wireless earbuds with active noise cancellation",
        price: 14939,
        image: "images/earbuds.jpg",
        category: "Audio",
        variants: { color: ["Black", "White", "Blue"] }
    },
    {
        id: 15,
        name: "Power Bank",
        description: "20000mAh portable power bank with fast charging",
        price: 2904,
        image: "images/powerbank.jpg",
        category: "Accessories",
        variants: { color: ["Black", "White", "Blue"] }
    },
    {
        id: 16,
        name: "USB Flash Drive",
        description: "256GB USB 3.0 flash drive",
        price: 1659,
        image: "images/usb-drive.jpg",
        category: "Storage",
        variants: { size: ["128GB", "256GB", "512GB"], color: ["Black", "Silver", "Blue"] }
    },
    {
        id: 17,
        name: "External Hard Drive",
        description: "2TB portable external hard drive",
        price: 7469,
        image: "images/hard-drive.jpg",
        category: "Storage",
        variants: { size: ["1TB", "2TB", "4TB"], color: ["Black", "Silver"] }
    },
    {
        id: 18,
        name: "BackPack",
        description: "stdylish and durable laptop backpack",
        price: 1244,
        image: "images/backpack.jpg",
        category: "Accessories",
        variants: { color: ["Black", "White", "Gray"] }
    },
    {
        id: 19,
        name: "Laptop Sleeve",
        description: "Protective laptop sleeve with padding",
        price: 2489,
        image: "images/laptop-sleeve.jpg",
        category: "Accessories",
        variants: { size: ["13\"", "15\"", "17\""], color: ["Black", "Gray", "Blue"] }
    },
    {
        id: 20,
        name: "Wireless Charger",
        description: "Fast wireless charging pad",
        price: 3319,
        image: "images/wireless-charger.jpg",
        category: "Accessories",
        variants: { color: ["Black", "White"] }
    }
];


// Filter and search state
let filteredProducts = [...products];
let currentView = 'grid';
let selectedVariants = {}; // Store selected variants for each product

// Cart state
let cart = JSON.parse(localStorage.getItem('cart')) || [];

// Initialize app
document.addEventListener('DOMContentLoaded', () => {
    checkLoginStatus();
    initializeCategories();
    renderProducts();
    renderCart();
    setupEventListeners();
    updateCartCount();
    updateResultsCount();
});

// Check login status and update UI
function checkLoginStatus() {
    const isLoggedIn = localStorage.getItem('userLoggedIn') === 'true';
    const userMenu = document.getElementById('userMenu');
    const authLinks = document.getElementById('authLinks');
    const userName = document.getElementById('userName');
    const userEmailDisplay = document.getElementById('userEmailDisplay');
    
    if (isLoggedIn) {
        const userNameValue = localStorage.getItem('userName') || 'User';
        const userEmail = localStorage.getItem('userEmail') || '';
        
        if (userMenu) {
            userMenu.style.display = 'block';
            if (userName) userName.textContent = userNameValue;
            if (userEmailDisplay) userEmailDisplay.textContent = userEmail;
        }
        if (authLinks) {
            authLinks.style.display = 'none';
        }
    } else {
        if (userMenu) {
            userMenu.style.display = 'none';
        }
        if (authLinks) {
            authLinks.style.display = 'flex';
        }
    }
}

// Logout function
function logout() {
    localStorage.removeItem('userLoggedIn');
    localStorage.removeItem('userEmail');
    localStorage.removeItem('userName');
    checkLoginStatus();
    showNotification('Logged out successfully');
}

// Setup event listeners
function setupEventListeners() {
    // Navigation
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const section = link.getAttribute('data-section');
            if (section) {
                showSection(section);
            }
        });
    });

    // Checkout button
    document.getElementById('checkout-btn')?.addEventListener('click', () => {
        if (cart.length > 0) {
            showSection('checkout');
            renderCheckout();
        }
    });

    // Back to cart button
    document.getElementById('back-to-cart-btn')?.addEventListener('click', () => {
        showSection('cart');
    });

    // Continue shopping button
    document.getElementById('continue-shopping-btn')?.addEventListener('click', () => {
        showSection('products');
    });

    // Checkout form submission
    document.getElementById('checkout-form')?.addEventListener('submit', handleCheckout);

    // Card number formatting
    const cardNumberInput = document.getElementById('cardNumber');
    if (cardNumberInput) {
        cardNumberInput.addEventListener('input', formatCardNumber);
    }

    // Expiry date formatting
    const expiryInput = document.getElementById('expiryDate');
    if (expiryInput) {
        expiryInput.addEventListener('input', formatExpiryDate);
    }

    // Search functionality
    const searchInput = document.getElementById('search-input');
    if (searchInput) {
        searchInput.addEventListener('input', handleSearch);
    }

    // Clear search
    document.getElementById('clear-search')?.addEventListener('click', () => {
        searchInput.value = '';
        document.getElementById('clear-search').style.display = 'none';
        handleSearch();
    });

    // Category filter
    document.getElementById('category-filter')?.addEventListener('change', applyFilters);

    // Sort filter
    document.getElementById('sort-filter')?.addEventListener('change', applyFilters);

    // Price filter
    document.getElementById('price-filter')?.addEventListener('change', applyFilters);

    // View toggle
    document.querySelectorAll('.view-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('.view-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            currentView = btn.getAttribute('data-view');
            renderProducts();
        });
    });

    // User menu toggle
    const userInfo = document.querySelector('.user-info');
    const userMenu = document.getElementById('userMenu');
    if (userInfo && userMenu) {
        userInfo.addEventListener('click', (e) => {
            e.stopPropagation();
            userMenu.classList.toggle('active');
        });

        // Close dropdown when clicking outside
        document.addEventListener('click', (e) => {
            if (!userMenu.contains(e.target)) {
                userMenu.classList.remove('active');
            }
        });
    }

    // Logout button
    const logoutBtn = document.getElementById('logoutBtn');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', (e) => {
            e.preventDefault();
            logout();
        });
    }
}

// Show section
function showSection(sectionName) {
    document.querySelectorAll('.section').forEach(section => {
        section.classList.remove('active');
    });

    const sectionMap = {
        'products': 'products-section',
        'cart': 'cart-section',
        'checkout': 'checkout-section'
    };

    const sectionId = sectionMap[sectionName] || `${sectionName}-section`;
    document.getElementById(sectionId)?.classList.add('active');

    // Update nav active state
    document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('data-section') === sectionName) {
            link.classList.add('active');
        }
    });
}

// Initialize categories
function initializeCategories() {
    const categories = [...new Set(products.map(p => p.category))].sort();
    const categoryFilter = document.getElementById('category-filter');
    if (categoryFilter) {
        categories.forEach(category => {
            const option = document.createElement('option');
            option.value = category;
            option.textContent = category;
            categoryFilter.appendChild(option);
        });
    }
}

// Handle search
function handleSearch() {
    const searchTerm = document.getElementById('search-input').value.toLowerCase().trim();
    const clearBtn = document.getElementById('clear-search');
    
    if (clearBtn) {
        clearBtn.style.display = searchTerm ? 'block' : 'none';
    }
    
    applyFilters();
}

// Apply all filters
function applyFilters() {
    const searchTerm = document.getElementById('search-input')?.value.toLowerCase().trim() || '';
    const category = document.getElementById('category-filter')?.value || 'all';
    const sortBy = document.getElementById('sort-filter')?.value || 'default';
    const priceRange = document.getElementById('price-filter')?.value || 'all';

    // Filter by search
    filteredProducts = products.filter(product => {
        const matchesSearch = !searchTerm || 
            product.name.toLowerCase().includes(searchTerm) ||
            product.description.toLowerCase().includes(searchTerm) ||
            product.category.toLowerCase().includes(searchTerm);
        
        return matchesSearch;
    });

    // Filter by category
    if (category !== 'all') {
        filteredProducts = filteredProducts.filter(p => p.category === category);
    }

    // Filter by price range (in INR)
    if (priceRange !== 'all') {
        filteredProducts = filteredProducts.filter(product => {
            const price = product.price;
            switch(priceRange) {
                case '0-2000': return price < 2000;
                case '2000-5000': return price >= 2000 && price < 5000;
                case '5000-10000': return price >= 5000 && price < 10000;
                case '10000-20000': return price >= 10000 && price < 20000;
                case '20000-30000': return price >= 20000 && price < 30000;
                case '30000+': return price >= 30000;
                default: return true;
            }
        });
    }

    // Sort products
    switch(sortBy) {
        case 'price-low':
            filteredProducts.sort((a, b) => a.price - b.price);
            break;
        case 'price-high':
            filteredProducts.sort((a, b) => b.price - a.price);
            break;
        case 'name-asc':
            filteredProducts.sort((a, b) => a.name.localeCompare(b.name));
            break;
        case 'name-desc':
            filteredProducts.sort((a, b) => b.name.localeCompare(a.name));
            break;
    }

    renderProducts();
    updateResultsCount();
}

// Update results count
function updateResultsCount() {
    const count = filteredProducts.length;
    const resultsCount = document.getElementById('results-count');
    if (resultsCount) {
        resultsCount.textContent = `${count} product${count !== 1 ? 's' : ''} found`;
    }
}

// Render products
function renderProducts() {
    const productsGrid = document.getElementById('products-grid');
    if (!productsGrid) return;

    // Update grid/list class
    productsGrid.className = currentView === 'list' ? 'products-list' : 'products-grid';

    if (filteredProducts.length === 0) {
        productsGrid.innerHTML = `
            <div class="no-products">
                <i class="fas fa-search"></i>
                <p>No products found matching your criteria</p>
                <button class="btn btn-secondary" onclick="clearAllFilters()">Clear Filters</button>
            </div>
        `;
        return;
    }

    productsGrid.innerHTML = filteredProducts.map(product => {
        const variants = product.variants || {};
        const variantOptions = Object.keys(variants).map(key => {
            const options = variants[key];
            return `
                <div class="variant-group">
                    <label>${key.charAt(0).toUpperCase() + key.slice(1)}:</label>
                    <select class="variant-select" data-product-id="${product.id}" data-variant-type="${key}">
                        ${options.map(opt => `<option value="${opt}">${opt}</option>`).join('')}
                    </select>
                </div>
            `;
        }).join('');

        const hasVariants = Object.keys(variants).length > 0;
        const productCardClass = currentView === 'list' ? 'product-card-list' : 'product-card';

        return `
            <div class="${productCardClass}">
                <div class="product-image">
                    <img src="${product.image}" alt="${product.name}" loading="lazy" onerror="this.src='https://via.placeholder.com/500x500/f3f4f6/9ca3af?text=${encodeURIComponent(product.name)}'">
                </div>
                <div class="product-info">
                    <div class="product-category">${product.category}</div>
                    <h3 class="product-name">${product.name}</h3>
                    <p class="product-description">${product.description}</p>
                    ${hasVariants ? `<div class="product-variants">${variantOptions}</div>` : ''}
                    <div class="product-footer">
                        <span class="product-price">₹${product.price.toLocaleString('en-IN')}</span>
                        <button class="btn btn-primary btn-sm" onclick="addToCart(${product.id})">
                            <i class="fas fa-cart-plus"></i> Add to Cart
                        </button>
                    </div>
                </div>
            </div>
        `;
    }).join('');

    // Add event listeners for variant selects
    document.querySelectorAll('.variant-select').forEach(select => {
        select.addEventListener('change', (e) => {
            const productId = parseInt(e.target.getAttribute('data-product-id'));
            const variantType = e.target.getAttribute('data-variant-type');
            if (!selectedVariants[productId]) {
                selectedVariants[productId] = {};
            }
            selectedVariants[productId][variantType] = e.target.value;
        });
    });
}

// Clear all filters
function clearAllFilters() {
    document.getElementById('search-input').value = '';
    document.getElementById('category-filter').value = 'all';
    document.getElementById('sort-filter').value = 'default';
    document.getElementById('price-filter').value = 'all';
    document.getElementById('clear-search').style.display = 'none';
    applyFilters();
}

// Add to cart
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    // Get selected variants
    const variants = selectedVariants[productId] || {};
    const variantString = Object.keys(variants).length > 0 
        ? ` (${Object.entries(variants).map(([k, v]) => `${k}: ${v}`).join(', ')})`
        : '';

    // Check if same product with same variants exists
    const cartKey = `${productId}-${JSON.stringify(variants)}`;
    const existingItem = cart.find(item => {
        const itemKey = `${item.id}-${JSON.stringify(item.variants || {})}`;
        return itemKey === cartKey;
    });

    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            ...product,
            quantity: 1,
            variants: variants,
            variantString: variantString
        });
    }

    saveCart();
    updateCartCount();
    
    // Show notification
    showNotification(`${product.name}${variantString} added to cart!`);
}

// Remove from cart
function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    saveCart();
    updateCartCount();
    renderCart();
}

// Update quantity
function updateQuantity(productId, change) {
    const item = cart.find(item => item.id === productId);
    if (!item) return;

    item.quantity += change;
    if (item.quantity <= 0) {
        removeFromCart(productId);
    } else {
        saveCart();
        renderCart();
        updateCartCount();
    }
}

// Update quantity by index (for items with variants)
function updateQuantityByIndex(index, change) {
    if (index < 0 || index >= cart.length) return;
    
    cart[index].quantity += change;
    if (cart[index].quantity <= 0) {
        removeFromCartByIndex(index);
    } else {
        saveCart();
        renderCart();
        updateCartCount();
    }
}

// Set quantity by index
function setQuantityByIndex(index, quantity) {
    if (index < 0 || index >= cart.length) return;
    const qty = parseInt(quantity);
    if (isNaN(qty) || qty < 1) return;

    cart[index].quantity = qty;
    saveCart();
    renderCart();
    updateCartCount();
}

// Remove from cart by index
function removeFromCartByIndex(index) {
    if (index < 0 || index >= cart.length) return;
    cart.splice(index, 1);
    saveCart();
    updateCartCount();
    renderCart();
}

// Save cart to localStorage
function saveCart() {
    localStorage.setItem('cart', JSON.stringify(cart));
}

// Update cart count
function updateCartCount() {
    const count = cart.reduce((sum, item) => sum + item.quantity, 0);
    const cartCountElements = document.querySelectorAll('.cart-count');
    cartCountElements.forEach(el => {
        el.textContent = count;
    });
}

// Render cart
function renderCart() {
    const cartItems = document.getElementById('cart-items');
    const cartSummary = document.getElementById('cart-summary');
    
    if (!cartItems) return;

    if (cart.length === 0) {
        cartItems.innerHTML = `
            <div class="empty-cart">
                <i class="fas fa-shopping-cart"></i>
                <p>Your cart is empty</p>
                <a href="#" class="btn btn-primary" onclick="showSection('products'); return false;">Continue Shopping</a>
            </div>
        `;
        cartSummary.style.display = 'none';
    } else {
        cartItems.innerHTML = cart.map((item, index) => {
            const variantText = item.variantString || '';
            const cartItemKey = `${item.id}-${JSON.stringify(item.variants || {})}`;
            return `
            <div class="cart-item" data-cart-key="${cartItemKey}">
                <div class="cart-item-image">
                    <img src="${item.image}" alt="${item.name}" loading="lazy" onerror="this.src='https://via.placeholder.com/120x120/f3f4f6/9ca3af?text=${encodeURIComponent(item.name)}'">
                </div>
                <div class="cart-item-details">
                    <h3 class="cart-item-name">${item.name}${variantText}</h3>
                    <div class="cart-item-price">₹${item.price.toLocaleString('en-IN')}</div>
                    <div class="cart-item-controls">
                        <div class="quantity-control">
                            <button class="quantity-btn" onclick="updateQuantityByIndex(${index}, -1)">
                                <i class="fas fa-minus"></i>
                            </button>
                            <input type="number" class="quantity-input" value="${item.quantity}" 
                                   min="1" onchange="setQuantityByIndex(${index}, this.value)">
                            <button class="quantity-btn" onclick="updateQuantityByIndex(${index}, 1)">
                                <i class="fas fa-plus"></i>
                            </button>
                        </div>
                        <button class="btn btn-danger btn-sm remove-btn" onclick="removeFromCartByIndex(${index})">
                            <i class="fas fa-trash"></i> Remove
                        </button>
                    </div>
                </div>
            </div>
        `;
        }).join('');

        cartSummary.style.display = 'block';
        updateCartSummary();
    }
}

// Set quantity directly
function setQuantity(productId, quantity) {
    const qty = parseInt(quantity);
    if (isNaN(qty) || qty < 1) return;

    const item = cart.find(item => item.id === productId);
    if (item) {
        item.quantity = qty;
        saveCart();
        renderCart();
        updateCartCount();
    }
}

// Update cart summary
function updateCartSummary() {
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const shipping = 99; // ₹99 shipping in INR
    const tax = Math.round(subtotal * 0.18); // 18% GST in India
    const total = subtotal + shipping + tax;

    document.getElementById('subtotal').textContent = `₹${subtotal.toLocaleString('en-IN')}`;
    document.getElementById('shipping').textContent = `₹${shipping.toLocaleString('en-IN')}`;
    document.getElementById('tax').textContent = `₹${tax.toLocaleString('en-IN')}`;
    document.getElementById('total').textContent = `₹${total.toLocaleString('en-IN')}`;
}

// Render checkout
function renderCheckout() {
    const checkoutItems = document.getElementById('checkout-items');
    if (!checkoutItems) return;

    checkoutItems.innerHTML = cart.map(item => {
        const variantText = item.variantString || '';
        return `
        <div class="checkout-item">
            <div class="checkout-item-image">
                <img src="${item.image}" alt="${item.name}" loading="lazy" onerror="this.src='https://via.placeholder.com/80x80/f3f4f6/9ca3af?text=${encodeURIComponent(item.name)}'">
            </div>
            <div class="checkout-item-details">
                <div class="checkout-item-name">${item.name}${variantText}</div>
                <div class="checkout-item-info">Quantity: ${item.quantity}</div>
            </div>
            <div class="checkout-item-price">₹${(item.price * item.quantity).toLocaleString('en-IN')}</div>
        </div>
    `;
    }).join('');

    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const shipping = 99; // ₹99 shipping in INR
    const tax = Math.round(subtotal * 0.18); // 18% GST in India
    const total = subtotal + shipping + tax;

    document.getElementById('checkout-subtotal').textContent = `₹${subtotal.toLocaleString('en-IN')}`;
    document.getElementById('checkout-shipping').textContent = `₹${shipping.toLocaleString('en-IN')}`;
    document.getElementById('checkout-tax').textContent = `₹${tax.toLocaleString('en-IN')}`;
    document.getElementById('checkout-total').textContent = `₹${total.toLocaleString('en-IN')}`;
}

// Format card number
function formatCardNumber(e) {
    let value = e.target.value.replace(/\s/g, '');
    let formattedValue = value.match(/.{1,4}/g)?.join(' ') || value;
    e.target.value = formattedValue;
}

// Format expiry date
function formatExpiryDate(e) {
    let value = e.target.value.replace(/\D/g, '');
    if (value.length >= 2) {
        value = value.substring(0, 2) + '/' + value.substring(2, 4);
    }
    e.target.value = value;
}

// Handle checkout
function handleCheckout(e) {
    e.preventDefault();
    
    const formData = new FormData(e.target);
    const orderData = {
        customer: {
            firstName: formData.get('firstName'),
            lastName: formData.get('lastName'),
            email: formData.get('email'),
            phone: formData.get('phone')
        },
        shipping: {
            address: formData.get('address'),
            city: formData.get('city'),
            state: formData.get('state'),
            zipCode: formData.get('zipCode'),
            country: formData.get('country')
        },
        payment: {
            cardNumber: formData.get('cardNumber'),
            expiryDate: formData.get('expiryDate'),
            cvv: formData.get('cvv'),
            cardName: formData.get('cardName')
        },
        items: cart,
        totals: {
            subtotal: cart.reduce((sum, item) => sum + (item.price * item.quantity), 0),
            shipping: 99,
            tax: Math.round(cart.reduce((sum, item) => sum + (item.price * item.quantity), 0) * 0.18),
            total: cart.reduce((sum, item) => sum + (item.price * item.quantity), 0) + 99 + Math.round(cart.reduce((sum, item) => sum + (item.price * item.quantity), 0) * 0.18)
        }
    };

    // Display order confirmation
    displayOrderConfirmation(orderData);
    
    // Clear cart
    cart = [];
    saveCart();
    updateCartCount();
    
    // Show confirmation section
    showSection('confirmation');
}

// Display order confirmation
function displayOrderConfirmation(orderData) {
    const orderDetails = document.getElementById('order-details');
    if (!orderDetails) return;

    const orderNumber = 'ORD-' + Date.now().toString().slice(-8);
    
    orderDetails.innerHTML = `
        <h3>Order Details</h3>
        <div class="order-detail-row">
            <span>Order Number:</span>
            <strong>${orderNumber}</strong>
        </div>
        <div class="order-detail-row">
            <span>Customer:</span>
            <span>${orderData.customer.firstName} ${orderData.customer.lastName}</span>
        </div>
        <div class="order-detail-row">
            <span>Email:</span>
            <span>${orderData.customer.email}</span>
        </div>
        <div class="order-detail-row">
            <span>Shipping Address:</span>
            <span>${orderData.shipping.address}, ${orderData.shipping.city}, ${orderData.shipping.state} ${orderData.shipping.zipCode}</span>
        </div>
        <div class="order-detail-row">
            <span>Items:</span>
            <span>${orderData.items.length} item(s)</span>
        </div>
        <div class="order-detail-row">
            <span>Total Amount:</span>
            <strong>₹${orderData.totals.total.toLocaleString('en-IN')}</strong>
        </div>
    `;
}

// Show notification
function showNotification(message) {
    // Create notification element
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: var(--success-color);
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 8px;
        box-shadow: var(--shadow-lg);
        z-index: 1000;
        animation: slideIn 0.3s ease-out;
    `;
    notification.textContent = message;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease-out';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 3000);
}

// Add CSS animations
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(400px);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

