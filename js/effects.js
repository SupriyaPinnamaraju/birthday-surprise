
const canvas = document.getElementById("starCanvas");
const ctx = canvas.getContext("2d");

let stars = [];
let animationFrame;

const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
).matches;

function resizeCanvas() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    canvas.width = window.innerWidth * dpr;
    canvas.height = window.innerHeight * dpr;

    canvas.style.width = `${window.innerWidth}px`;
    canvas.style.height = `${window.innerHeight}px`;

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    createStars();
}

function createStars() {
    stars = [];

    const count = Math.min(
        220,
        Math.floor((window.innerWidth * window.innerHeight) / 5000)
    );

    for (let i = 0; i < count; i++) {
        stars.push({
            x: Math.random() * window.innerWidth,
            y: Math.random() * window.innerHeight,
            radius: Math.random() * 1.5 + 0.3,
            opacity: Math.random(),
            speed: Math.random() * 0.015 + 0.003
        });
    }
}

function drawStars() {
    ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

    stars.forEach(star => {
        ctx.beginPath();

        ctx.arc(
            star.x,
            star.y,
            star.radius,
            0,
            Math.PI * 2
        );

        ctx.fillStyle =
            `rgba(255, 255, 255, ${star.opacity})`;

        ctx.shadowBlur = 8;
        ctx.shadowColor = "#c9a8ff";

        ctx.fill();

        if (!reducedMotion) {
            star.opacity += star.speed;

            if (star.opacity >= 1 || star.opacity <= 0.15) {
                star.speed *= -1;
            }
        }
    });

    ctx.shadowBlur = 0;

    if (!reducedMotion) {
        animationFrame = requestAnimationFrame(drawStars);
    }
}

function createParticles() {
    const container = document.getElementById("particles");

    for (let i = 0; i < 25; i++) {
        const particle = document.createElement("span");

        particle.className = "particle";

        particle.style.left = `${Math.random() * 100}%`;

        particle.style.animationDuration =
            `${8 + Math.random() * 12}s`;

        particle.style.animationDelay =
            `${Math.random() * 10}s`;

        particle.style.opacity = Math.random();

        container.appendChild(particle);
    }
}

// Celebration burst for the first interaction
window.createStarBurst = function () {
    const container = document.getElementById("particles");

    for (let i = 0; i < 35; i++) {
        const star = document.createElement("span");

        star.className = "particle";

        star.style.left = `${35 + Math.random() * 30}%`;
        star.style.bottom = `${35 + Math.random() * 25}%`;
        star.style.animationDuration = "2.5s";
        star.style.animationDelay = "0s";

        container.appendChild(star);

        setTimeout(() => star.remove(), 3000);
    }
};

window.addEventListener("resize", resizeCanvas);

resizeCanvas();
createParticles();
drawStars();
