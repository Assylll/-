const yesBtn = document.querySelector(".yes-btn");
const noBtn = document.querySelector(".no-btn");
const question = document.querySelector(".question");
const gif = document.querySelector(".gif");

yesBtn.addEventListener("click", () => {
  question.textContent = "I love you too! 😘";
  gif.src = "https://media1.giphy.com/media/iCVzZwwE6QNAV2tEE0/giphy.gif";
});

/**
 * Перемещает noBtn в случайную позицию, но:
 * - внутри видимой области окна (viewport)
 * - далеко от yesBtn (чтобы не сливались)
 * Алгоритм: пробует случайные позиции до 100 попыток,
 * принимает первую подходящую (расстояние между центрами больше порога).
 */
function moveNoBtn() {
  const yesRect = yesBtn.getBoundingClientRect();
  const noRect = noBtn.getBoundingClientRect();

  // отступы от краев окна (px)
  const EDGE = 12;

  // размеры доступной области
  const maxX = window.innerWidth - noRect.width - EDGE;
  const maxY = window.innerHeight - noRect.height - EDGE;

  // минимальное расстояние между центрами кнопок (px)
  const minCenterDist = Math.max(yesRect.width, noRect.width) + 24;

  let candidateX, candidateY, dist;
  let attempts = 0;
  do {
    candidateX = Math.floor(Math.random() * (Math.max(EDGE, maxX - EDGE) )) + EDGE;
    candidateY = Math.floor(Math.random() * (Math.max(EDGE, maxY - EDGE) )) + EDGE;

    const yesCenterX = yesRect.left + yesRect.width / 2;
    const yesCenterY = yesRect.top + yesRect.height / 2;
    const noCenterX = candidateX + noRect.width / 2;
    const noCenterY = candidateY + noRect.height / 2;

    dist = Math.hypot(yesCenterX - noCenterX, yesCenterY - noCenterY);
    attempts++;
  } while (dist < minCenterDist && attempts < 120);

  // если не занялось абсолютное позиционирование — делаем его
  noBtn.style.position = "absolute";
  // ставим высокий z-index чтобы не "утонуть" под другими элементами
  noBtn.style.zIndex = 9999;
  noBtn.style.left = candidateX + "px";
  noBtn.style.top = candidateY + "px";
  // небольшой визуальный эффект — прыжок
  noBtn.style.transform = "scale(1.05)";
  setTimeout(() => (noBtn.style.transform = "scale(1)"), 140);
}

/* Поддержка: мышь (desktop) и тач (мобильные) */
noBtn.addEventListener("mouseenter", (e) => {
  // не перемещаем слишком часто при повторном наведении
  moveNoBtn();
});

noBtn.addEventListener("touchstart", (e) => {
  // предотвратить мгновенное "кликание" и дать эффект прыжка
  e.preventDefault();
  moveNoBtn();
}, {passive: false});

/* Немного защиты: если окно изменило размер, и кнопка оказалась вне области — вернуть её в видимую зону */
window.addEventListener("resize", () => {
  const rect = noBtn.getBoundingClientRect();
  const margin = 12;
  let fixed = false;
  let newLeft = rect.left, newTop = rect.top;

  if (rect.right > window.innerWidth - margin) {
    newLeft = window.innerWidth - rect.width - margin;
    fixed = true;
  }
  if (rect.left < margin) {
    newLeft = margin;
    fixed = true;
  }
  if (rect.bottom > window.innerHeight - margin) {
    newTop = window.innerHeight - rect.height - margin;
    fixed = true;
  }
  if (rect.top < margin) {
    newTop = margin;
    fixed = true;
  }
  if (fixed) {
    noBtn.style.position = "absolute";
    noBtn.style.left = Math.max(12, newLeft) + "px";
    noBtn.style.top = Math.max(12, newTop) + "px";
  }
});
