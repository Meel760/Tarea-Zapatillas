document.addEventListener("DOMContentLoaded", () => {

  document.querySelectorAll(".add-to-cart").forEach((btn) => {
    btn.addEventListener("click", () => {
      const nombre = btn.dataset.product;
      alert("Añadido al carrito: " + nombre);
    });
  });

  const form = document.getElementById("newsletterForm");
  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const email = document.getElementById("email").value;
      alert("¡Gracias por suscribirte! " + email);
      form.reset();
    });
  }

});
