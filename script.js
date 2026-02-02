// DARK MODE
const toggle = document.getElementById("toggleTheme");
toggle.addEventListener("click", () => {
  document.body.classList.toggle("dark");
});

// FILTROS
const buttons = document.querySelectorAll(".filters button");
const cards = document.querySelectorAll(".card");
const featuredSection = document.querySelector(".featured");

buttons.forEach((button) => {
  button.addEventListener("click", () => {
    // Estado activo
    buttons.forEach((btn) => btn.classList.remove("active"));
    button.classList.add("active");

    const filter = button.dataset.filter;

    // Mostrar / ocultar recomendados
    if (filter === "all") {
      featuredSection.style.display = "block";
    } else {
      featuredSection.style.display = "none";
    }

    // Filtrar tarjetas
    cards.forEach((card) => {
      if (filter === "all" || card.classList.contains(filter)) {
        card.style.display = "block";
      } else {
        card.style.display = "none";
      }
    });
  });
});
