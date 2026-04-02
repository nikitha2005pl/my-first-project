// Product price (fixed)
const price = 1500;

// Elements
const quantityInput = document.getElementById("quantity");
const button = document.getElementById("calculate-btn");
const totalDisplay = document.getElementById("total");

// Button click event
button.addEventListener("click", function () {

    let quantity = quantityInput.value;

    // Validation
    if (quantity === "") {
        alert("Quantity should not be empty");
        return;
    }

    quantity = Number(quantity);

    if (isNaN(quantity)) {
        alert("Enter valid number");
        return;
    }

    if (quantity <= 0) {
        alert("Quantity should be positive");
        return;
    }

    // Calculation
    let total = price * quantity;

    // Display
    totalDisplay.innerText = "Total Price: ₹" + total;
});