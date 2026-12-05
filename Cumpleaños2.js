const starsContainer = document.querySelector(".stars");

for (let i = 0; i < 80; i++) {
  const star = document.createElement("div");
  star.classList.add("star");
  star.style.left = Math.random() * 100 + "vw";
  star.style.top = Math.random() * 100 + "vh";
  star.style.animationDuration = (3 + Math.random() * 5) + "s";
  star.style.animationDelay = Math.random() * 5 + "s";
  starsContainer.appendChild(star);
}

const btn = document.getElementById("showBtn");
const specialMessage = document.getElementById("specialMessage");

btn.addEventListener("click", () => {
  specialMessage.classList.toggle("hidden");
  btn.textContent = specialMessage.classList.contains("hidden")
    ? "Ver mensaje especial"
    : "Ocultar mensaje";
});
