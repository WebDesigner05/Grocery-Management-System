// Load cart from localStorage or initialize empty
let cart = JSON.parse(localStorage.getItem('cart')) || [];

// Add to cart function
function addToCart(name, price, image) {
    // Check if item exists in cart
    const existingItem = cart.find(item => item.name === name);

    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({ name, price, image, quantity: 1 });
    }

    // Save to localStorage
    localStorage.setItem('cart', JSON.stringify(cart));
    alert(`${name} added to cart!`);
}

// Remove from cart function
function removeFromCart(name) {
    cart = cart.filter(item => item.name !== name);
    localStorage.setItem('cart', JSON.stringify(cart));
}

// Update quantity
function updateQuantity(name, qty) {
    const item = cart.find(i => i.name === name);
    if (item) {
        item.quantity = qty;
        localStorage.setItem('cart', JSON.stringify(cart));
    }
}

// Get cart for display
function getCart() {
    return JSON.parse(localStorage.getItem('cart')) || [];
}
