// Récupérer tous les éléments du panier
const cartItems = document.querySelectorAll(".cart-item");
const totalPriceElement = document.querySelector("#total-price");

// Fonction pour recalculer le prix total
function updateTotal() {
  let total = 0;
  document.querySelectorAll(".cart-item").forEach(item => {
    const price = parseFloat(item.querySelector(".price").textContent.replace("$", ""));
    const quantity = parseInt(item.querySelector(".quantity").textContent);
    total += price * quantity;
  });
  totalPriceElement.textContent = "$" + total.toFixed(2);
}

// Ajouter les événements à chaque item
cartItems.forEach(item => {
  const plusBtn = item.querySelector(".plus");
  const minusBtn = item.querySelector(".minus");
  const quantityElement = item.querySelector(".quantity");
  const deleteBtn = item.querySelector(".delete");
  const likeBtn = item.querySelector(".like");

  // Augmenter la quantité
  plusBtn.addEventListener("click", () => {
    let qty = parseInt(quantityElement.textContent);
    quantityElement.textContent = qty + 1;
    updateTotal();
  });

  // Diminuer la quantité (min 1)
  minusBtn.addEventListener("click", () => {
    let qty = parseInt(quantityElement.textContent);
    if (qty > 1) {
      quantityElement.textContent = qty - 1;
      updateTotal();
    }
  });

  // Supprimer un article
  deleteBtn.addEventListener("click", () => {
    item.remove();
    updateTotal();
  });

  // Like/unlike (toggle classe CSS)
  likeBtn.addEventListener("click", () => {
    likeBtn.classList.toggle("liked");
  });
});

// Calcul initial au chargement
updateTotal();
