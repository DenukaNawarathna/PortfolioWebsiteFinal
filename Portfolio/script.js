// ── Navbar toggle ──────────────────────────
const togglebtn = document.querySelector(".togglebtn");
const nav       = document.querySelector(".navlinks");

togglebtn.addEventListener("click", function () {
    this.classList.toggle("click");
    nav.classList.toggle("open");
});

// ── Typed.js ──────────────────────────────
const typed = new Typed(".input", {
    strings: ["Frontend Developer", "UX Designer", "Web Developer"],
    typeSpeed: 70,
    backSpeed: 55,
    loop: true
});