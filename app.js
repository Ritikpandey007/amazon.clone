let cartCount = 0;
const cartBadge = document.getElementById('cart-count');
const addToCartButtons = document.querySelectorAll('.add-to-cart-btn');

addToCartButtons.forEach(button => {
    button.addEventListener('click', () => {
        cartCount++;
        cartBadge.innerText = cartCount;
        
        // Button texture update temporary satisfaction ke liye
        button.innerText = "✓ Added";
        button.style.backgroundColor = "#232f3e";
        button.style.color = "white";
        
        setTimeout(() => {
            button.innerText = "Add to Cart";
            button.style.backgroundColor = "#ffd814";
            button.style.color = "black";
        }, 1500);
    });
});