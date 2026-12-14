
/* =========================
   LLUVIA DE SATURNOS
========================= */

const rain = document.getElementById("saturnRain");

const totalSaturns = 25;

for (let i = 0; i < totalSaturns; i++) {

  const saturn = document.createElement("span");

  saturn.className = "saturn";
  saturn.textContent = "🪐";

  saturn.style.left = `${Math.random() * 100}%`;

  saturn.style.setProperty(
    "--size",
    `${18 + Math.random() * 24}px`
  );

  saturn.style.setProperty(
    "--duration",
    `${9 + Math.random() * 12}s`
  );

  saturn.style.setProperty(
    "--delay",
    `${-Math.random() * 20}s`
  );

  saturn.style.setProperty(
    "--drift",
    `${-65 + Math.random() * 130}px`
  );

  saturn.style.setProperty(
    "--opacity",
    `${0.35 + Math.random() * 0.5}`
  );

  rain.appendChild(saturn);
}


/* =========================
   BOTÓN DE ENTRADA
========================= */

const startButton = document.getElementById("startButton");

const intro = document.getElementById("intro");

const gift = document.getElementById("gift");

startButton.addEventListener("click", () => {

  startButton.disabled = true;

  // Desaparece la pantalla inicial
  intro.classList.add("hide");

  // Aparece el regalo
  window.setTimeout(() => {

    intro.hidden = true;

    gift.classList.add("show");

    gift.setAttribute("aria-hidden", "false");

  }, 650);

});
