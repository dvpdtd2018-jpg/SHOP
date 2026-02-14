const envelope = document.getElementById("envelope");
const container = document.querySelector(".envelope-container");

envelope.addEventListener("click", () => {
  envelope.classList.toggle("open");
  container.classList.toggle("open");
});