const startBtn = document.getElementById('startBtn');
const introScreen = document.getElementById('intro-screen');
const heartScene = document.getElementById('heart-scene');
const flyingContainer = document.getElementById('flying-wishes');

const wishesList = [
  "Простите за то, что бываю таким идиотом!",
  "Счастья и радости каждый день ☀️",
  "Пусть 13-е число принесет удачу! 🍀",
  "Спасибо за вашу любовь и тепло ✨",
  "Долгих и светлых лет жизни 🌸",
  "Уюта и гармонии в нашем доме 🏡",
  "Вы лучшие родители на свете! 🌟",
  "Пусть сбываются все мечты 💫",
  "Больше поводов для улыбок 😊",
  "Берегите себя, я вас очень люблю! 💖"
];

let wishCounter = 0;

function spawnFlyingWish() {
  const pill = document.createElement('div');
  pill.className = 'wish-pill';
  pill.textContent = wishesList[wishCounter % wishesList.length];
  wishCounter++;

  const isTopZone = Math.random() > 0.5;
  const topPercent = isTopZone
    ? (13 + Math.random() * 22)
    : (64 + Math.random() * 20);

  pill.style.top = topPercent + '%';

  const duration = 6.5 + Math.random() * 3;
  pill.style.animationDuration = duration + 's';

  flyingContainer.appendChild(pill);

  setTimeout(() => {
    pill.remove();
  }, duration * 1000 + 200);
}

startBtn.addEventListener('click', () => {
  introScreen.classList.add('fade-out');

  setTimeout(() => {
    heartScene.classList.add('visible');

    spawnFlyingWish();
    setTimeout(spawnFlyingWish, 1400);
    setInterval(spawnFlyingWish, 2200);
  }, 5000);
});
