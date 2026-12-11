
const products = [
    {
        id: 1,
        name: "Men's T-Shirt",
        category: "Fashion",
        price: 499,
        image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500"
    },
    {
        id: 2,
        name: "Women's Handbag",
        category: "Accessories",
        price: 899,
        image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=500"
    },
    {
        id: 3,
        name: "Wireless Headphones",
        category: "Electronics",
        price: 1499,
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500"
    },
    {
        id: 4,
        name: "Smart Watch",
        category: "Electronics",
        price: 1999,
        image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500"
    },
    {
        id: 5,
        name: "Casual Shoes",
        category: "Fashion",
        price: 1299,
        image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500"
    },
    {
        id: 6,
        name: "Sunglasses",
        category: "Accessories",
        price: 599,
        image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=500"
    },
    {
        id: 7,
        name: "Camera",
        category: "Electronics",
        price: 2499,
        image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=500"
    },
    {
        id: 8,
        name: "Backpack",
        category: "Accessories",
        price: 799,
        image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500"
    }
];

let cart = [];

const productContainer =
    document.getElementById("productContainer");

const cartPanel =
    document.getElementById("cartPanel");

function displayProducts(list) {
    productContainer.innerHTML = "";

    if (list.length === 0) {
        productContainer.textContent = "No products found.";
        return;
    }

    list.forEach(product => {
        const card = document.createElement("div");
        card.className = "product-card";

        const image = document.createElement("img");
        image.src = product.image;
        image.alt = product.name;
        image.loading = "lazy";

        const title = document.createElement("h3");
        title.textContent = product.name;

        const price = document.createElement("p");
        price.textContent = "Price: ₹" + product.price;

        const button = document.createElement("button");
        button.textContent = "Add to Cart";
        button.addEventListener("click", () => {
            addToCart(product.id);
        });

        card.append(image, title, price, button);
        productContainer.appendChild(card);
    });
}

function addToCart(id) {
    const product = products.find(item => item.id === id);
    const existingItem = cart.find(item => item.id === id);

    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({ ...product, quantity: 1 });
    }

    updateCart();
}

function updateCart() {
    const cartItems = document.getElementById("cartItems");
    const cartCount = document.getElementById("cartCount");
    const cartTotal = document.getElementById("cartTotal");

    cartItems.innerHTML = "";

    let total = 0;
    let count = 0;

    cart.forEach(item => {
        total += item.price * item.quantity;
        count += item.quantity;

        const row = document.createElement("div");
        row.className = "cart-item";

        const details = document.createElement("span");
        details.textContent =
            `${item.name} x ${item.quantity} - ₹${item.price * item.quantity}`;

        const removeButton = document.createElement("button");
        removeButton.textContent = "Remove";
        removeButton.addEventListener("click", () => {
            removeFromCart(item.id);
        });

        row.append(details, removeButton);
        cartItems.appendChild(row);
    });

    cartCount.textContent = count;
    cartTotal.textContent = total;
}

function removeFromCart(id) {
    cart = cart.filter(item => item.id !== id);
    updateCart();
}

// Search products
document.getElementById("searchInput")
    .addEventListener("input", filterProducts);

// Filter by category
document.getElementById("categoryFilter")
    .addEventListener("change", filterProducts);

function filterProducts() {
    const search = document
        .getElementById("searchInput")
        .value.toLowerCase();

    const category = document
        .getElementById("categoryFilter").value;

    const filtered = products.filter(product => {
        const matchesName =
            product.name.toLowerCase().includes(search);

        const matchesCategory =
            category === "All" || product.category === category;

        return matchesName && matchesCategory;
    });

    displayProducts(filtered);
}

// Open cart
document.getElementById("cartButton")
    .addEventListener("click", () => {
        cartPanel.classList.add("active");
    });

// Close cart
document.getElementById("closeCart")
    .addEventListener("click", () => {
        cartPanel.classList.remove("active");
    });

// Initial display
displayProducts(products);
updateCart();
