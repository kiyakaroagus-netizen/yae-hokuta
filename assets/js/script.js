const navbar = document.getElementById("navbar");

window.addEventListener("scroll", () => {
  navbar.classList.toggle("scrolled", window.scrollY > 50);
});

// Guard: menuBtn tidak ada di HTML versi ini, tanpa ini JS crash dan carousel tidak jalan
const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

if (menuBtn && navLinks) {
  menuBtn.addEventListener("click", () => {
    navLinks.classList.toggle("active");
  });
}

const items = document.querySelectorAll(".item");
let current = 0;

function updateCarousel() {
  const total = items.length;

  items.forEach(item => {
    item.className = "item hidden";
  });

  items[current % total].className = "item center";
  items[(current + 1) % total].className = "item right-top";
  items[(current + 2) % total].className = "item right-bottom";

  current++;
}

updateCarousel();
setInterval(updateCarousel, 3200);