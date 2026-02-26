// ===============================
// Shopping Cart Functionality
// ===============================

// Update total price
function updateTotal() {
  let items = document.querySelectorAll(".cart-item");
  let total = 0;

  items.forEach(item => {
    let price = parseFloat(item.querySelector(".item-price").textContent.replace("$", ""));
    let quantity = parseInt(item.querySelector(".quantity").textContent);
    total += price * quantity;
  });

  document.querySelector("#total-price").textContent = "$" + total.toFixed(2);
}

// Handle quantity increase
document.querySelectorAll(".plus-btn").forEach(button => {
  button.addEventListener("click", function() {
    let quantityElement = this.parentElement.querySelector(".quantity");
    let quantity = parseInt(quantityElement.textContent);
    quantityElement.textContent = quantity + 1;
    updateTotal();
  });
});

// Handle quantity decrease
document.querySelectorAll(".minus-btn").forEach(button => {
  button.addEventListener("click", function() {
    let quantityElement = this.parentElement.querySelector(".quantity");
    let quantity = parseInt(quantityElement.textContent);
    if (quantity > 1) {
      quantityElement.textContent = quantity - 1;
      updateTotal();
    }
  });
});

// Handle delete item
document.querySelectorAll(".delete-btn").forEach(button => {
  button.addEventListener("click", function() {
    let item = this.closest(".cart-item");
    item.remove();
    updateTotal();
  });
});

// Handle like button
document.querySelectorAll(".like-btn").forEach(button => {
  button.addEventListener("click", function() {
    this.classList.toggle("liked"); // CSS should style .liked (e.g., red heart)
  });
});

// Initialize total on page load
updateTotal();
