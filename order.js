// Order Page JavaScript
document.addEventListener('DOMContentLoaded', function() {
    initOrderPage();
    loadProducts();
    initEventListeners();
});

// Global variables
let cart = [];
let products = [];

// Initialize Order Page
function initOrderPage() {
    // Initialize cart from localStorage if available
    const savedCart = localStorage.getItem('delicacyCart');
    if (savedCart) {
        cart = JSON.parse(savedCart);
        updateCartDisplay();
    }
}

// Load Products
function loadProducts() {
    // Sample product data (in real app, this would come from an API)
    products = [
        {
            id: 1,
            name: "Fresh Organic Fruits 250g",
            price: 7.99,
            image: "./images/—Pngtree—red cherries fruit_19599025.png",
            category: "Fresh Items",
            discount: 25,
            inStock: true
        },
        {
            id: 2,
            name: "Organic Orange Fruits 250g",
            price: 7.99,
            image: "./images/—Pngtree—orange fruits on white background_15912700.png",
            category: "Fresh Items",
            discount: 25,
            inStock: true
        },
        {
            id: 3,
            name: "Fresh Avocado 250g",
            price: 7.99,
            image: "./images/—Pngtree—avocado png avocado fruit ai_13246237.png",
            category: "Fresh Items",
            discount: 25,
            inStock: true
        },
        {
            id: 4,
            name: "Longkong Langsart Fruit 250g",
            price: 7.99,
            image: "./images/vecteezy_longkong-langsart-fruit-with-green-leaf-isolated-on-a_52387480.png",
            category: "Fresh Items",
            discount: 25,
            inStock: true
        },
        {
            id: 5,
            name: "Fresh Mango 250g",
            price: 7.99,
            image: "./images/vecteezy_mango-fruit-isolated-illustration_23742362.png",
            category: "Fresh Items",
            discount: 25,
            inStock: true
        },
        {
            id: 6,
            name: "Mixed Fruits Sliced 250g",
            price: 7.99,
            image: "./images/vecteezy_mix-fruits-sliced-on-transparent-background_47117601.png",
            category: "Fresh Items",
            discount: 25,
            inStock: true
        }
    ];
    
    displayProducts();
}

// Display Products
function displayProducts() {
    const productGrid = document.getElementById('productGrid');
    
    if (!productGrid) return;
    
    productGrid.innerHTML = products.map(product => `
        <div class="order-product-card" data-id="${product.id}">
            <div class="product-image">
                <img src="${product.image}" alt="${product.name}">
                ${product.discount ? `<span class="discount-badge">-${product.discount}%</span>` : ''}
            </div>
            <div class="product-info">
                <span class="category">${product.category}</span>
                <h3>${product.name}</h3>
                <div class="price-info">
                    <span class="price">$${product.price}</span>
                    <span class="unit">kg</span>
                </div>
                <div class="product-actions">
                    <div class="quantity-controls">
                        <button class="qty-btn minus" onclick="updateQuantity(${product.id}, -1)">-</button>
                        <span class="quantity" id="qty-${product.id}">0</span>
                        <button class="qty-btn plus" onclick="updateQuantity(${product.id}, 1)">+</button>
                    </div>
                    <button class="add-to-cart-btn" onclick="addToCart(${product.id})">
                        <i class="fa-solid fa-cart-plus"></i>
                        Add to Cart
                    </button>
                </div>
            </div>
        </div>
    `).join('');
    
    // Update quantities for items already in cart
    updateProductQuantities();
}

// Update Product Quantities
function updateProductQuantities() {
    cart.forEach(item => {
        const qtyElement = document.getElementById(`qty-${item.id}`);
        if (qtyElement) {
            qtyElement.textContent = item.quantity;
        }
    });
}

// Update Quantity
function updateQuantity(productId, change) {
    const qtyElement = document.getElementById(`qty-${productId}`);
    let currentQty = parseInt(qtyElement.textContent) || 0;
    let newQty = Math.max(0, currentQty + change);
    
    qtyElement.textContent = newQty;
    
    // Update cart if quantity changed
    if (newQty !== currentQty) {
        updateCartItem(productId, newQty);
    }
}

// Add to Cart
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;
    
    const qtyElement = document.getElementById(`qty-${productId}`);
    const quantity = parseInt(qtyElement.textContent) || 0;
    
    if (quantity === 0) {
        showNotification('Please select a quantity first!', 'warning');
        return;
    }
    
    // Check if item already in cart
    const existingItem = cart.find(item => item.id === productId);
    
    if (existingItem) {
        existingItem.quantity += quantity;
    } else {
        cart.push({
            id: product.id,
            name: product.name,
            price: product.price,
            image: product.image,
            quantity: quantity
        });
    }
    
    // Reset quantity display
    qtyElement.textContent = '0';
    
    // Update cart
    updateCart();
    showNotification(`${product.name} added to cart!`, 'success');
}

// Update Cart Item
function updateCartItem(productId, quantity) {
    if (quantity === 0) {
        cart = cart.filter(item => item.id !== productId);
    } else {
        const item = cart.find(item => item.id === productId);
        if (item) {
            item.quantity = quantity;
        }
    }
    
    updateCart();
}

// Update Cart
function updateCart() {
    // Save to localStorage
    localStorage.setItem('delicacyCart', JSON.stringify(cart));
    
    // Update display
    updateCartDisplay();
    
    // Update product quantities
    updateProductQuantities();
}

// Update Cart Display
function updateCartDisplay() {
    const cartItems = document.getElementById('cartItems');
    const cartCount = document.getElementById('cartCount');
    const checkoutBtn = document.getElementById('checkoutBtn');
    
    if (!cartItems || !cartCount || !checkoutBtn) return;
    
    // Update cart count
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCount.textContent = totalItems;
    
    // Update cart items
    if (cart.length === 0) {
        cartItems.innerHTML = `
            <div class="empty-cart">
                <i class="fa-solid fa-shopping-basket"></i>
                <p>Your cart is empty</p>
                <span>Add some products to get started!</span>
            </div>
        `;
        checkoutBtn.disabled = true;
    } else {
        cartItems.innerHTML = cart.map(item => `
            <div class="cart-item">
                <div class="cart-item-image">
                    <img src="${item.image}" alt="${item.name}">
                </div>
                <div class="cart-item-details">
                    <h4>${item.name}</h4>
                    <p class="cart-item-price">$${item.price} per kg</p>
                    <div class="cart-item-controls">
                        <button class="qty-btn minus" onclick="updateQuantity(${item.id}, -1)">-</button>
                        <span class="quantity">${item.quantity}</span>
                        <button class="qty-btn plus" onclick="updateQuantity(${item.id}, 1)">+</button>
                        <button class="remove-btn" onclick="removeFromCart(${item.id})">
                            <i class="fa-solid fa-trash"></i>
                        </button>
                    </div>
                </div>
                <div class="cart-item-total">
                    $${(item.price * item.quantity).toFixed(2)}
                </div>
            </div>
        `).join('');
        checkoutBtn.disabled = false;
    }
    
    // Update summary
    updateCartSummary();
}

// Remove from Cart
function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    updateCart();
    showNotification('Item removed from cart!', 'info');
}

// Update Cart Summary
function updateCartSummary() {
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const shipping = subtotal > 0 ? 5.99 : 0;
    const tax = subtotal * 0.08; // 8% tax
    const total = subtotal + shipping + tax;
    
    document.getElementById('subtotal').textContent = `$${subtotal.toFixed(2)}`;
    document.getElementById('shipping').textContent = `$${shipping.toFixed(2)}`;
    document.getElementById('tax').textContent = `$${tax.toFixed(2)}`;
    document.getElementById('total').textContent = `$${total.toFixed(2)}`;
}

// Initialize Event Listeners
function initEventListeners() {
    // Checkout button
    const checkoutBtn = document.getElementById('checkoutBtn');
    if (checkoutBtn) {
        checkoutBtn.addEventListener('click', openCheckoutModal);
    }
    
    // Close modal
    const closeModal = document.getElementById('closeModal');
    if (closeModal) {
        closeModal.addEventListener('click', closeCheckoutModal);
    }
    
    // Back to cart button
    const backToCart = document.getElementById('backToCart');
    if (backToCart) {
        backToCart.addEventListener('click', closeCheckoutModal);
    }
    
    // Checkout form
    const checkoutForm = document.getElementById('checkoutForm');
    if (checkoutForm) {
        checkoutForm.addEventListener('submit', handleCheckout);
    }
    
    // Payment method toggle
    const paymentMethods = document.querySelectorAll('input[name="paymentMethod"]');
    paymentMethods.forEach(method => {
        method.addEventListener('change', togglePaymentMethod);
    });
    
    // Close modal when clicking outside
    const modal = document.getElementById('checkoutModal');
    if (modal) {
        modal.addEventListener('click', function(e) {
            if (e.target === modal) {
                closeCheckoutModal();
            }
        });
    }
}

// Open Checkout Modal
function openCheckoutModal() {
    const modal = document.getElementById('checkoutModal');
    if (modal) {
        modal.style.display = 'flex';
        populateOrderSummary();
        document.body.style.overflow = 'hidden';
    }
}

// Close Checkout Modal
function closeCheckoutModal() {
    const modal = document.getElementById('checkoutModal');
    if (modal) {
        modal.style.display = 'none';
        document.body.style.overflow = 'auto';
    }
}

// Populate Order Summary
function populateOrderSummary() {
    const summaryContainer = document.getElementById('modalOrderSummary');
    if (!summaryContainer) return;
    
    const summaryHTML = cart.map(item => `
        <div class="summary-item">
            <div class="summary-item-info">
                <span class="summary-item-name">${item.name}</span>
                <span class="summary-item-qty">x${item.quantity}</span>
            </div>
            <span class="summary-item-price">$${(item.price * item.quantity).toFixed(2)}</span>
        </div>
    `).join('');
    
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const shipping = 5.99;
    const tax = subtotal * 0.08;
    const total = subtotal + shipping + tax;
    
    summaryContainer.innerHTML = `
        ${summaryHTML}
        <div class="summary-divider"></div>
        <div class="summary-item">
            <span>Subtotal</span>
            <span>$${subtotal.toFixed(2)}</span>
        </div>
        <div class="summary-item">
            <span>Shipping</span>
            <span>$${shipping.toFixed(2)}</span>
        </div>
        <div class="summary-item">
            <span>Tax</span>
            <span>$${tax.toFixed(2)}</span>
        </div>
        <div class="summary-item total">
            <span>Total</span>
            <span>$${total.toFixed(2)}</span>
        </div>
    `;
}

// Toggle Payment Method
function togglePaymentMethod() {
    const cardDetails = document.getElementById('cardDetails');
    const paymentMethod = document.querySelector('input[name="paymentMethod"]:checked').value;
    
    if (paymentMethod === 'card') {
        cardDetails.style.display = 'block';
    } else {
        cardDetails.style.display = 'none';
    }
}

// Handle Checkout
function handleCheckout(e) {
    e.preventDefault();
    
    const formData = new FormData(e.target);
    const orderData = Object.fromEntries(formData.entries());
    
    // Validate form
    if (!validateCheckoutForm(orderData)) {
        return;
    }
    
    // Show loading state
    const submitBtn = e.target.querySelector('button[type="submit"]');
    const originalText = submitBtn.innerHTML;
    submitBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Processing...';
    submitBtn.disabled = true;
    
    // Simulate order processing
    setTimeout(() => {
        // Process order (in real app, send to server)
        processOrder(orderData);
        
        // Reset form and close modal
        e.target.reset();
        closeCheckoutModal();
        
        // Reset button
        submitBtn.innerHTML = originalText;
        submitBtn.disabled = false;
    }, 2000);
}

// Validate Checkout Form
function validateCheckoutForm(data) {
    const requiredFields = ['firstName', 'lastName', 'email', 'phone', 'address', 'city', 'state', 'zipCode', 'country'];
    
    for (let field of requiredFields) {
        if (!data[field]) {
            showNotification(`Please fill in ${field.replace(/([A-Z])/g, ' $1').toLowerCase()}`, 'error');
            return false;
        }
    }
    
    if (data.paymentMethod === 'card') {
        if (!data.cardNumber || !data.expiry || !data.cvv) {
            showNotification('Please fill in all card details', 'error');
            return false;
        }
    }
    
    return true;
}

// Process Order
function processOrder(orderData) {
    // Clear cart
    cart = [];
    localStorage.removeItem('delicacyCart');
    updateCartDisplay();
    
    // Show success message
    showNotification('Order placed successfully! Thank you for your purchase.', 'success');
    
    // In real app, you would:
    // 1. Send order to server
    // 2. Process payment
    // 3. Send confirmation email
    // 4. Update inventory
}

// Show Notification
function showNotification(message, type = 'info') {
    // Remove existing notifications
    const existingNotifications = document.querySelectorAll('.notification');
    existingNotifications.forEach(notification => notification.remove());
    
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;
    
    // Style the notification
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: ${type === 'success' ? '#27ae60' : type === 'error' ? '#e74c3c' : type === 'warning' ? '#f39c12' : '#3498db'};
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 10px;
        box-shadow: 0 10px 30px rgba(0,0,0,0.2);
        z-index: 10000;
        transform: translateX(400px);
        transition: transform 0.3s ease;
        font-weight: 500;
        max-width: 300px;
        animation: slideInRight 0.3s ease;
    `;
    
    // Add to body
    document.body.appendChild(notification);
    
    // Animate in
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);
    
    // Auto remove after 4 seconds
    setTimeout(() => {
        notification.style.transform = 'translateX(400px)';
        setTimeout(() => {
            if (notification.parentNode) {
                notification.parentNode.removeChild(notification);
            }
        }, 300);
    }, 4000);
}

// Add CSS animations
const style = document.createElement('style');
style.textContent = `
    @keyframes slideInRight {
        from { transform: translateX(400px); }
        to { transform: translateX(0); }
    }
    
    .notification {
        animation: slideInRight 0.3s ease;
    }
    
    .checkout-btn:disabled {
        opacity: 0.6;
        cursor: not-allowed;
    }
    
    .checkout-btn:disabled:hover {
        transform: none;
        box-shadow: none;
    }
`;

document.head.appendChild(style); 