document.addEventListener('DOMContentLoaded', () => {
    updateCartCount();
    checkAuthStatus();
});

function updateCartCount() {
    const cart = JSON.parse(localStorage.getItem('luxury_cart')) || [];
    const countElement = document.getElementById('cart-count');
    if (countElement) {
        countElement.textContent = cart.length;
    }
}

function checkAuthStatus() {
    const username = localStorage.getItem('luxury_username');
    const authLink = document.getElementById('auth-link');
    if (username && authLink) {
        authLink.textContent = 'Logout';
        authLink.href = '#';
        authLink.addEventListener('click', (e) => {
            e.preventDefault();
            localStorage.removeItem('luxury_username');
            window.location.reload();
        });
    }
}

function addToCart(id, name, price, image) {
    const cart = JSON.parse(localStorage.getItem('luxury_cart')) || [];
    cart.push({ id, name, price, image });
    localStorage.setItem('luxury_cart', JSON.stringify(cart));
    updateCartCount();
    alert('Added to cart!');
}
