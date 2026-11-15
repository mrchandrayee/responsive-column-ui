const gallery = document.querySelector(".gallery-container");
const columns = [...document.querySelectorAll(".column")];

// Make each panel keyboard-accessible with the same focus/hover affordance.
columns.forEach((column) => {
  column.tabIndex = 0;
  column.setAttribute("role", "group");
});

// On touch screens, tap a panel to hold its expanded state.
if (window.matchMedia("(hover: none)").matches) {
  columns.forEach((column) => {
    column.addEventListener("click", () => {
      const wasActive = column.classList.contains("is-active");
      columns.forEach((item) => item.classList.remove("is-active"));
      if (!wasActive) column.classList.add("is-active");
    });
  });
}
