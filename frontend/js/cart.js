document.addEventListener('DOMContentLoaded', () => {
    renderCart();
});

function renderCart() {
    const cart = JSON.parse(localStorage.getItem('luxury_cart')) || [];
    const container = document.getElementById('cart-items');
    const totalEl = document.getElementById('cart-total');
    
    if (cart.length === 0) {
        container.innerHTML = '<div class="empty-cart">Your cart is currently empty.</div>';
        totalEl.textContent = 'Total: $0.00';
        return;
    }

    container.innerHTML = '';
    let total = 0;

    cart.forEach((item, index) => {
        total += item.price;
        const div = document.createElement('div');
        div.className = 'cart-item';
        div.innerHTML = `
            <div>
                <h4 style="font-family: var(--font-serif);">${item.name}</h4>
                <p style="color: var(--text-muted)">$${item.price.toLocaleString(undefined, {minimumFractionDigits: 2})}</p>
            </div>
            <button class="btn-outline" style="padding: 0.5rem 1rem;" onclick="removeFromCart(${index})">Remove</button>
        `;
        container.appendChild(div);
    });

    totalEl.textContent = `Total: $${total.toLocaleString(undefined, {minimumFractionDigits: 2})}`;
}

function removeFromCart(index) {
    const cart = JSON.parse(localStorage.getItem('luxury_cart')) || [];
    cart.splice(index, 1);
    localStorage.setItem('luxury_cart', JSON.stringify(cart));
    renderCart();
    updateCartCount();
}

function checkout() {
    const cart = JSON.parse(localStorage.getItem('luxury_cart')) || [];
    if (cart.length === 0) return alert('Cart is empty.');
    alert('Thank you for your purchase! We will contact you shortly regarding delivery.');
    localStorage.removeItem('luxury_cart');
    renderCart();
    updateCartCount();
}
