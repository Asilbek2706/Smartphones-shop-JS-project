const products = [
    { id: 1, name: "iPhone 12", price: 999 },
    { id: 2, name: "Samsung Galaxy S21", price: 799 },
    { id: 3, name: "Google Pixel 5", price: 699 },
];

const ShoppingCart = {
    cart: [],

    render: function () {
        const cartContainer = document.getElementById('cart-items');
        const totalDisplay = document.getElementById('total-price');

        cartContainer.innerHTML = '';

        if (this.cart.length === 0) {
            cartContainer.innerHTML = '<p style="text-align:center; color:#999;">Savatcha bo\'sh</p>';
        }

        this.cart.forEach(item => {
            cartContainer.innerHTML += `
      <div class="cart-item">
        <div class="item-info">
          <span class="item-name">${item.name}</span>
          <span class="item-price">${item.quantity} dona x $${item.price}</span>
        </div>
        <button class="btn-remove" onclick="ShoppingCart.removeProduct(${item.id})">O'chirish</button>
      </div>
    `;
        });

        totalDisplay.innerText = this.getTotalPrice();
    },

    addProduct: function (productId) {
        const productData = products.find(p => p.id === productId);
        const existingProduct = this.cart.find(item => item.id === productId);

        if (existingProduct) {
            existingProduct.quantity += 1;
        } else {
            this.cart.push({ ...productData, quantity: 1 });
        }
        this.render();
    },

    removeProduct: function (productId) {
        this.cart = this.cart.filter(item => item.id !== productId);
        this.render();
    },

    getTotalPrice: function () {
        return this.cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    },

    clearCart: function () {
        this.cart = [];
        this.render();
    }
};

function initProducts() {
    const productList = document.getElementById('product-list');
    products.forEach(p => {
        productList.innerHTML += `
      <div class="product-card">
        <h3>${p.name}</h3>
        <p>$${p.price}</p>
        <button onclick="ShoppingCart.addProduct(${p.id})">Savatga qo'shish</button>
      </div>
    `;
    });
}

initProducts();