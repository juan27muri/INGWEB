document.addEventListener("DOMContentLoaded", function() {
    const cartItems = document.querySelector(".cart-items");
    const totalItems = document.getElementById("total-items");
    const totalPrice = document.getElementById("total-price");

    cartItems.addEventListener("change", updateCart);
    cartItems.addEventListener("click", function(event) {
        if (event.target.classList.contains("remove-item")) {
            removeItem(event.target.closest(".cart-item"));
        }
    });

    function updateCart() {
        let items = cartItems.querySelectorAll(".cart-item");
        let total = 0;
        let itemCount = 0;
        const precioFijo = 350000; 

        items.forEach(function(item) {
            let quantity = parseInt(item.querySelector("input[name='quantity']").value);
            total += quantity * precioFijo;
            itemCount += quantity;
        });

        totalItems.textContent = itemCount;
        totalPrice.textContent = "$" + total.toLocaleString("es-CO");
    }

    function removeItem(item) {
        item.remove();
        updateCart();
    }

    // Actualizar carrito al cargar la página
    updateCart();
});
