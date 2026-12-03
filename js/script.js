/* ===== INISIALISASI AOS ===== */
AOS.init({
  duration: 900,
  once: true,
  offset: 80,
});

/* ===== LOVE COUNTER ===== */
// GANTI tanggal jadian kamu (format: YYYY-MM-DDTHH:MM:SS)
// Tanggal jadian: 3 November 2026, jam 23:25
const startDate = new Date(2026, 10, 3, 23, 25, 0).getTime();

function updateCounter() {
  const now = new Date().getTime();
  const distance = now - startDate;

  const days = Math.floor(distance / (1000 * 60 * 60 * 24));
  const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
  const seconds = Math.floor((distance % (1000 * 60)) / 1000);

  document.getElementById('days').textContent = days;
  document.getElementById('hours').textContent = hours;
  document.getElementById('minutes').textContent = minutes;
  document.getElementById('seconds').textContent = seconds;
}
updateCounter();
setInterval(updateCounter, 1000);

/* ===== PARTIKEL HATI DI HERO ===== */
const particlesContainer = document.getElementById('particles');
const emojis = ['❤️', '💕', '💖', '✨', '💗'];

function createParticle() {
  const el = document.createElement('div');
  el.className = 'particle';
  el.textContent = emojis[Math.floor(Math.random() * emojis.length)];
  el.style.left = Math.random() * 100 + 'vw';
  el.style.animationDuration = (6 + Math.random() * 6) + 's';
  el.style.fontSize = (0.8 + Math.random() * 1) + 'rem';
  particlesContainer.appendChild(el);

  setTimeout(() => el.remove(), 12000);
}
setInterval(createParticle, 500);

/* ===== MUSIC TOGGLE ===== */
const musicBtn = document.getElementById('musicToggle');
const bgMusic = document.getElementById('bgMusic');
let isPlaying = false;

musicBtn.addEventListener('click', () => {
  if (isPlaying) {
    bgMusic.pause();
    musicBtn.classList.remove('playing');
  } else {
    bgMusic.play().catch(() => {});
    musicBtn.classList.add('playing');
  }
  isPlaying = !isPlaying;
});

// Coba autoplay setelah interaksi pertama
document.body.addEventListener('click', function startOnce() {
  if (!isPlaying) {
    bgMusic.play().then(() => {
      musicBtn.classList.add('playing');
      isPlaying = true;
    }).catch(() => {});
  }
  document.body.removeEventListener('click', startOnce);
}, { once: true });

/* ===== SURAT CINTA (ENVELOPE) ===== */
const envelope = document.getElementById('envelope');
const letterContent = document.getElementById('letterContent');
const typedTextElement = document.getElementById('typedText');

const letterText = `Sayang, terima kasih sudah hadir di hidupku.
Satu bulan ini terasa singkat, tapi penuh dengan tawa dan kebahagiaan.
Aku bersyukur bisa mengenalmu dan menjalani hari-hari bersamamu.
Semoga kita bisa terus bersama, melewati banyak bulan dan tahun lagi.
Aku sayang kamu, selalu. ❤️`;

envelope.addEventListener('click', () => {
  // Sembunyikan amplop dan tampilkan kotak surat
  envelope.style.display = 'none';
  letterContent.classList.add('show');

  // Efek ketik manual (tanpa library Typed.js)
  let i = 0;
  typedTextElement.innerHTML = ""; // Kosongkan teks awal
  
  function typeWriter() {
    if (i < letterText.length) {
      // Ganti enter (\n) menjadi <br> agar baris baru terbaca di HTML
      if (letterText.charAt(i) === '\n') {
        typedTextElement.innerHTML += '<br>';
      } else {
        typedTextElement.innerHTML += letterText.charAt(i);
      }
      i++;
      setTimeout(typeWriter, 40); // Kecepatan ketik (40ms per huruf)
    }
  }
  
  // Mulai ketik setelah kotak muncul
  setTimeout(typeWriter, 300);
});

/* ===== SURPRISE BUTTON ===== */
const surpriseBtn = document.getElementById('surpriseBtn');

surpriseBtn.addEventListener('click', () => {
  // Confetti
  confetti({
    particleCount: 150,
    spread: 90,
    origin: { y: 0.7 },
    colors: ['#FFB6C1', '#E6E6FA', '#D4AF37', '#ff8fab'],
  });

  // Confetti kedua (delay)
  setTimeout(() => {
    confetti({
      particleCount: 100,
      angle: 60,
      spread: 70,
      origin: { x: 0 },
      colors: ['#ff8fab', '#d46b9c'],
    });
    confetti({
      particleCount: 100,
      angle: 120,
      spread: 70,
      origin: { x: 1 },
      colors: ['#E6E6FA', '#D4AF37'],
    });
  }, 400);
});

/* ===== CURSOR HEART TRAIL (DESKTOP) ===== */
if (window.matchMedia('(pointer: fine)').matches) {
  document.addEventListener('mousemove', (e) => {
    if (Math.random() > 0.85) {
      const heart = document.createElement('div');
      heart.textContent = '❤';
      heart.style.position = 'fixed';
      heart.style.left = e.clientX + 'px';
      heart.style.top = e.clientY + 'px';
      heart.style.color = '#d46b9c';
      heart.style.fontSize = '14px';
      heart.style.pointerEvents = 'none';
      heart.style.opacity = '0.8';
      heart.style.transition = 'transform .8s, opacity .8s';
      heart.style.zIndex = '9999';
      document.body.appendChild(heart);

      requestAnimationFrame(() => {
        heart.style.transform = 'translateY(-30px) scale(0.5)';
        heart.style.opacity = '0';
      });

      setTimeout(() => heart.remove(), 800);
    }
  });
}
