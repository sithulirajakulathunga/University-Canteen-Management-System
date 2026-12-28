
const foods = [
    { id: 1, name: "Chicken Rice", price: 650, category: "Rice" },
    { id: 2, name: "Vegetable Rice", price: 450, category: "Rice" },
    { id: 3, name: "Chicken Roll", price: 120, category: "Short Eats" },
    { id: 4, name: "Fish Bun", price: 100, category: "Short Eats" },
    { id: 5, name: "Fresh Juice", price: 200, category: "Drinks" },
    { id: 6, name: "Tea", price: 100, category: "Drinks" }
];

let cart = [];

const foodList = document.getElementById("foodList");
const cartItems = document.getElementById("cartItems");
const cartCount = document.getElementById("cartCount");
const cartTotal = document.getElementById("cartTotal");
const checkoutBtn = document.getElementById("checkoutBtn");

function displayFoods(items = foods) {
    foodList.innerHTML = "";

    items.forEach(food => {
        foodList.innerHTML += `
            <div class="col-md-4 mb-4">
                <div class="card food-card h-100">
                    <div class="card-body">
                        <h5 class="card-title">${food.name}</h5>
                        <p class="card-text">Category: ${food.category}</p>
                        <h6>Rs. ${food.price}</h6>
                        <button class="btn btn-success"
                            onclick="addToCart(${food.id})">
                            Add to Cart
                        </button>
                    </div>
                </div>
            </div>
        `;
    });
}

function addToCart(foodId) {
    const food = foods.find(item => item.id === foodId);

    if (!food) return;

    const existingItem = cart.find(item => item.id === foodId);

    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({
            ...food,
            quantity: 1
        });
    }

    displayCart();
}

function displayCart() {
    cartItems.innerHTML = "";

    if (cart.length === 0) {
        cartItems.innerHTML = "<p>Your cart is empty.</p>";
    }

    let total = 0;
    let count = 0;

    cart.forEach(item => {
        const itemTotal = item.price * item.quantity;
        total += itemTotal;
        count += item.quantity;

        cartItems.innerHTML += `
            <div class="cart-item">
                <div>
                    <strong>${item.name}</strong>
                    <p>Rs. ${item.price} × ${item.quantity} = Rs. ${itemTotal}</p>
                </div>

                <div>
                    <button class="btn btn-sm btn-secondary"
                        onclick="changeQuantity(${item.id}, -1)">-</button>

                    <span class="mx-2">${item.quantity}</span>

                    <button class="btn btn-sm btn-secondary"
                        onclick="changeQuantity(${item.id}, 1)">+</button>

                    <button class="btn btn-sm btn-danger ms-2"
                        onclick="removeFromCart(${item.id})">Remove</button>
                </div>
            </div>
        `;
    });

    cartCount.textContent = count;
    cartTotal.textContent = total;
    checkoutBtn.disabled = cart.length === 0;
}

function changeQuantity(foodId, amount) {
    const item = cart.find(item => item.id === foodId);

    if (!item) return;

    item.quantity += amount;

    if (item.quantity <= 0) {
        removeFromCart(foodId);
    } else {
        displayCart();
    }
}

function removeFromCart(foodId) {
    cart = cart.filter(item => item.id !== foodId);
    displayCart();
}

function goToCart() {
    document.getElementById("cartSection").scrollIntoView({
        behavior: "smooth"
    });
}

function checkout() {
    if (cart.length === 0) return;

    alert("Order placed successfully!");

    cart = [];
    displayCart();
}

function filterFoods() {
    const searchText = document.getElementById("searchInput").value.toLowerCase();
    const category = document.getElementById("categoryFilter").value;

    const filteredFoods = foods.filter(food => {
        const matchesName = food.name.toLowerCase().includes(searchText);
        const matchesCategory = category === "All" || food.category === category;

        return matchesName && matchesCategory;
    });

    displayFoods(filteredFoods);
}

document.getElementById("searchInput").addEventListener("input", filterFoods);
document.getElementById("categoryFilter").addEventListener("change", filterFoods);

displayFoods();
displayCart();
