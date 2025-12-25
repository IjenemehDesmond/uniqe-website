let cart = [];
let darkMode = true;

function addToCart(item) {
    cart.push(item);
    updateCart();
}

function updateCart() {
    document.getElementById("cart-count").textContent = cart.length;

    const list = document.getElementById("cart-list");
    list.innerHTML = "";

    cart.forEach((item, index) => {
        const li = document.createElement("li");
        li.textContent = item + " ❌";
        li.onclick = () => removeItem(index);
        list.appendChild(li);
    });
}

function removeItem(index) {
    cart.splice(index, 1);
    updateCart();
}

function filterProducts(category) {
    document.querySelectorAll(".card").forEach(card => {
        card.style.display =
            category === "all" || card.classList.contains(category)
                ? "block"
                : "none";
    });
}

function toggleTheme() {
    darkMode = !darkMode;
    document.body.className = darkMode ? "dark" : "light";
}