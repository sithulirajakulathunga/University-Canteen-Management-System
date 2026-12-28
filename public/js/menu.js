
const foods = [
    {
        name: "Chicken Rice",
        category: "Rice",
        price: 650,
        emoji: "🍗"
    },
    {
        name: "Vegetable Rice",
        category: "Rice",
        price: 450,
        emoji: "🍚"
    },
    {
        name: "Chicken Roll",
        category: "Short Eats",
        price: 120,
        emoji: "🌯"
    },
    {
        name: "Fish Bun",
        category: "Short Eats",
        price: 100,
        emoji: "🥯"
    },
    {
        name: "Fresh Juice",
        category: "Drinks",
        price: 200,
        emoji: "🧃"
    },
    {
        name: "Tea",
        category: "Drinks",
        price: 100,
        emoji: "☕"
    }
];

const foodContainer = document.getElementById("foodContainer");

const searchInput = document.getElementById("searchInput");

const categoryFilter = document.getElementById("categoryFilter");


// Display food items
function displayFoods(foodList) {

    foodContainer.innerHTML = "";

    if (foodList.length === 0) {
        foodContainer.innerHTML = `
            <p class="text-center">No food items found.</p>
        `;
        return;
    }

    foodList.forEach(food => {

        foodContainer.innerHTML += `
            <div class="col-md-4 mb-4">

                <div class="card food-card h-100">

                    <div class="food-emoji">
                        ${food.emoji}
                    </div>

                    <div class="card-body">

                        <h5 class="card-title">
                            ${food.name}
                        </h5>

                        <p class="text-muted">
                            ${food.category}
                        </p>

                        <p class="food-price">
                            Rs. ${food.price.toFixed(2)}
                        </p>

                        <button class="btn add-btn w-100" disabled>
                            Add to Cart (Coming Soon)
                        </button>

                    </div>

                </div>

            </div>
        `;
    });
}


// Search and filter foods
function filterFoods() {

    const searchValue = searchInput.value.toLowerCase();

    const selectedCategory = categoryFilter.value;

    const filteredFoods = foods.filter(food => {

        const matchesSearch =
            food.name.toLowerCase().includes(searchValue);

        const matchesCategory =
            selectedCategory === "All" ||
            food.category === selectedCategory;

        return matchesSearch && matchesCategory;
    });

    displayFoods(filteredFoods);
}


// Event listeners
searchInput.addEventListener("input", filterFoods);

categoryFilter.addEventListener("change", filterFoods);


// Initial display
displayFoods(foods);
