const question = document.querySelector("#question");
const prompt = document.querySelector("#prompt");
const buttons = document.querySelector("#buttons");
const maybeButton = document.querySelector("#maybe-button");
const yesButton = document.querySelector("#yes-button");
const effects = document.querySelector("#effects");
const announcement = document.querySelector("#announcement");

let hasAccepted = false;
let maybeHasMoved = false;

function moveMaybeButton(event) {
  if (hasAccepted) return;

  const bounds = maybeButton.getBoundingClientRect();
  const padding = 12;
  const maxX = Math.max(padding, window.innerWidth - bounds.width - padding);
  const maxY = Math.max(padding, window.innerHeight - bounds.height - padding);

  if (!maybeHasMoved) {
    const placeholder = document.createElement("span");
    placeholder.setAttribute("aria-hidden", "true");
    placeholder.style.display = "block";
    placeholder.style.flex = "0 0 auto";
    placeholder.style.width = `${bounds.width}px`;
    placeholder.style.height = `${bounds.height}px`;
    maybeButton.replaceWith(placeholder);
    document.body.append(maybeButton);
    maybeButton.style.position = "fixed";
    maybeButton.style.margin = "0";
    maybeButton.style.left = `${bounds.left}px`;
    maybeButton.style.top = `${bounds.top}px`;
    maybeHasMoved = true;
  }

  const yesBounds = yesButton.getBoundingClientRect();
  const pointerX = event?.clientX;
  const pointerY = event?.clientY;
  let x = padding;
  let y = padding;

  for (let attempt = 0; attempt < 20; attempt += 1) {
    x = padding + Math.random() * Math.max(0, maxX - padding);
    y = padding + Math.random() * Math.max(0, maxY - padding);
    const overlapsYes =
      x < yesBounds.right &&
      x + bounds.width > yesBounds.left &&
      y < yesBounds.bottom &&
      y + bounds.height > yesBounds.top;
    const nearPointer =
      pointerX !== undefined &&
      pointerY !== undefined &&
      pointerX >= x - 24 &&
      pointerX <= x + bounds.width + 24 &&
      pointerY >= y - 24 &&
      pointerY <= y + bounds.height + 24;
    if (!overlapsYes && !nearPointer) break;
  }

  maybeButton.style.left = `${x}px`;
  maybeButton.style.top = `${y}px`;
}

maybeButton.addEventListener("pointerenter", moveMaybeButton);
maybeButton.addEventListener("pointerdown", (event) => {
  event.preventDefault();
  moveMaybeButton(event);
});
maybeButton.addEventListener("click", (event) => {
  event.preventDefault();
  moveMaybeButton(event);
});

window.addEventListener("resize", () => {
  if (!maybeHasMoved || hasAccepted) return;
  const bounds = maybeButton.getBoundingClientRect();
  const padding = 12;
  const x = Math.min(bounds.left, Math.max(padding, window.innerWidth - bounds.width - padding));
  const y = Math.min(bounds.top, Math.max(padding, window.innerHeight - bounds.height - padding));
  maybeButton.style.left = `${x}px`;
  maybeButton.style.top = `${y}px`;
});

function addEffect(className, character, x, y, options = {}) {
  const element = document.createElement("span");
  element.className = className;
  element.textContent = character;
  element.style.setProperty("--x", `${x}px`);
  element.style.setProperty("--y", `${y}px`);
  for (const [property, value] of Object.entries(options)) {
    element.style.setProperty(property, value);
  }
  effects.append(element);
  element.addEventListener("animationend", () => element.remove(), { once: true });
}

function celebrate(origin) {
  const heartColors = ["#f26f91", "#ed557d", "#ff9eb2", "#db496e", "#f7a9b8"];
  const decorations = ["♥", "♡", "💗"];

  for (let index = 0; index < 32; index += 1) {
    const angle = Math.random() * Math.PI * 2;
    const distance = 55 + Math.random() * 175;
    addEffect(
      "burst",
      decorations[Math.floor(Math.random() * decorations.length)],
      origin.x,
      origin.y,
      {
        "--dx": `${Math.cos(angle) * distance}px`,
        "--dy": `${Math.sin(angle) * distance}px`,
        "--rotation": `${Math.random() * 100 - 50}deg`,
        "--size": `${15 + Math.random() * 20}px`,
        "--color": heartColors[Math.floor(Math.random() * heartColors.length)],
      },
    );
  }

  for (let index = 0; index < 25; index += 1) {
    const x = Math.random() * window.innerWidth;
    addEffect(
      "rising-heart",
      decorations[Math.floor(Math.random() * decorations.length)],
      x,
      window.innerHeight,
      {
        "--x": `${(x / window.innerWidth) * 100}%`,
        "--size": `${16 + Math.random() * 20}px`,
        "--color": heartColors[Math.floor(Math.random() * heartColors.length)],
        "--drift": `${Math.random() * 100 - 50}px`,
      },
    );
  }

  for (let index = 0; index < 48; index += 1) {
    const x = Math.random() * window.innerWidth;
    const characters = ["♥", "♡", "✦", "★"];
    addEffect(
      "confetti",
      characters[Math.floor(Math.random() * characters.length)],
      x,
      0,
      {
        "--x": `${(x / window.innerWidth) * 100}%`,
        "--size": `${12 + Math.random() * 18}px`,
        "--color": heartColors[Math.floor(Math.random() * heartColors.length)],
        "--drift": `${Math.random() * 170 - 85}px`,
        "--rotation": `${Math.random() * 640 - 320}deg`,
        "--duration": `${2.5 + Math.random() * 2}s`,
      },
    );
  }

  for (let index = 0; index < 18; index += 1) {
    const x = Math.random() * window.innerWidth;
    const y = Math.random() * window.innerHeight;
    addEffect("sparkle-pop", "✦", x, y, {
      "--size": `${12 + Math.random() * 20}px`,
      "animation-delay": `${Math.random() * 700}ms`,
    });
  }
}

yesButton.addEventListener("click", () => {
  if (hasAccepted) return;
  hasAccepted = true;

  const origin = yesButton.getBoundingClientRect();
  buttons.hidden = true;
  buttons.style.display = "none";
  maybeButton.hidden = true;
  question.innerHTML = 'เย้!!! เค้าก็ชอบเธอเหมือนกัน <span aria-hidden="true">💗</span>';
  prompt.textContent = "ขอบคุณที่ทำให้วันนี้เป็นวันที่พิเศษนะ";
  document.body.classList.add("success");
  announcement.textContent = "เย้!!! เค้าก็ชอบเธอเหมือนกัน ขอบคุณที่ทำให้วันนี้เป็นวันที่พิเศษนะ";
  celebrate({
    x: origin.left + origin.width / 2,
    y: origin.top + origin.height / 2,
  });
});
