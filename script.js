// Theme Toggle
const toggle = document.getElementById("theme-toggle");
toggle.addEventListener("click", () => {
    document.body.classList.toggle("light");
    toggle.classList.toggle("fa-moon");
    toggle.classList.toggle("fa-sun");
});

// Scroll Reveal
const reveals = document.querySelectorAll(".reveal");
window.addEventListener("scroll", () => {
    reveals.forEach(el => {
        const top = el.getBoundingClientRect().top;
        if(top < window.innerHeight - 100){
            el.classList.add("active");
        }
    });
});

// Particles.js
particlesJS("particles-js", {
    particles: { number:{value:80}, size:{value:3}, move:{speed:2}, line_linked:{enable:true} }
});