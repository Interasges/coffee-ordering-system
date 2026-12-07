const form = document.getElementById("coffee-form");
const submitButton = document.getElementById("btn-submit");
const errorMessage = document.getElementById("error-message");
const confirmationMessage = document.getElementById("confirmation-message");
const orderDetails = document.getElementById("order-details");
const preferencesContainer = document.getElementById("detail-preferences-container");

form.addEventListener("submit", function(event) {
    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const coffee = document.getElementById("coffee-type").value;
    const size = document.getElementById("size").value;
    const quantity = document.getElementById("quantity").value;
    const temperature = document.querySelector('input[name="temperature"]:checked');
    const preferences = document.getElementById("preferences").value.trim();

    if (name === "") {
        errorMessage.textContent = "Please enter your name.";
        return;
    }

    if (coffee === "") {
        errorMessage.textContent = "Please select your coffee.";
        return;
    }

    if (size === "") {
        errorMessage.textContent = "Please select a size.";
        return;
    }

    if (temperature === null) {
        errorMessage.textContent = "Please select Hot or Cold.";
        return;
    }

    errorMessage.textContent = "";

    confirmationMessage.textContent = `Thank you for ordering, ${name}!`;

    document.getElementById("detail-coffee").textContent = coffee;
    document.getElementById("detail-size").textContent = size;
    document.getElementById("detail-quantity").textContent = quantity;
    document.getElementById("detail-temperature").textContent = temperature.value;

    if (preferences !== "") {
        document.getElementById("detail-preferences").textContent = preferences;
        preferencesContainer.hidden = false;
    } else {
        preferencesContainer.hidden = true;
    }

    orderDetails.hidden = false;

    submitButton.textContent = "Confirmed! ✅";
    submitButton.classList.add("confirmed");
});

form.addEventListener("input", function() {
    submitButton.textContent = "Place Order";
    submitButton.classList.remove("confirmed");

    errorMessage.textContent = "";
    confirmationMessage.textContent = "";

    orderDetails.hidden = true;
    preferencesContainer.hidden = true;
});