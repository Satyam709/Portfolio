// Departures board: open and close a row to show the project details.
document.querySelectorAll(".row-toggle").forEach((btn) => {
  btn.addEventListener("click", () => {
    const open = btn.getAttribute("aria-expanded") === "true";
    btn.setAttribute("aria-expanded", String(!open));
    btn.closest(".row").classList.toggle("open", !open);
  });
});

document.querySelector(".footnote").textContent = `© ${new Date().getFullYear()} Satyam Chauhan`;
