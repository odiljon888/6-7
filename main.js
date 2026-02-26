let cart = JSON.parse(localStorage.getItem("cart")) || [];

const buttons = document.querySelectorAll(".add-btn");
const products = document.querySelectorAll(".osno");
const count = document.getElementById("count");
const cartBox = document.getElementById("cartBox");
const cartList = document.getElementById("cartList");
const savatBtn = document.querySelector(".savat");

// Savat soni
function updateCount() {
    count.textContent = cart.length;
}

// Savatni chiqarish
function renderCart() {
    cartList.innerHTML = "";

    cart.forEach((item, index) => {
        const li = document.createElement("li");

        li.innerHTML = `
            ${item.name} - ${item.price} so'm 
            <button class="delete-btn" data-index="${index}">❌</button>
        `;

        cartList.appendChild(li);
    });

    localStorage.setItem("cart", JSON.stringify(cart));
    updateCount();
}

// Savatga qo‘shish
buttons.forEach((button, index) => {
    button.addEventListener("click", function(e) {
        e.preventDefault();

        const name = products[index].querySelector("h2").textContent;
        const priceText = products[index].querySelector("p").textContent;
        const price = Number(priceText.replaceAll(".", ""));

        cart.push({ name, price });

        renderCart();
    });
});

// O‘chirish (event delegation)
cartList.addEventListener("click", function(e) {
    if (e.target.classList.contains("delete-btn")) {
        const index = e.target.dataset.index;
        cart.splice(index, 1);
        renderCart();
    }
});

// Savatni ochish/yopish
savatBtn.addEventListener("click", function() {
    cartBox.style.display =
        cartBox.style.display === "none" ? "block" : "none";
});

updateCount();
renderCart();