// ===== MENU MOBILE =====
const hamburger = document.getElementById("hamburger");
const menu = document.getElementById("menu");

hamburger.addEventListener("click", () => {
    menu.classList.toggle("active");
});

// ===== FORM =====
document.getElementById("contatoForm").addEventListener("submit", function (e) {
    e.preventDefault();

    const nome = document.getElementById("nome").value.trim();
    const email = document.getElementById("email").value.trim();
    const msg = document.getElementById("mensagem").value.trim();

    if (!nome || !email || !msg) {
        alert("Por favor, preencha todos os campos.");
        return;
    }

    alert("Obrigado, " + nome + "! Sua mensagem foi enviada com sucesso.");
    this.reset();
});

// ===== SCROLL REVEAL =====
const reveals = document.querySelectorAll(".scroll-reveal");

function revealOnScroll() {
    for (let r of reveals) {
        const top = r.getBoundingClientRect().top;
        if (top < window.innerHeight - 100) {
            r.classList.add("visible");
        }
    }
}

window.addEventListener("scroll", revealOnScroll);
revealOnScroll();
