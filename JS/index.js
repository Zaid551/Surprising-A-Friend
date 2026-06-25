const candle = document.getElementById('birthdayCandle');
const stepText = document.getElementById('stepText');
const loader = document.getElementById('loader');
const mainContent = document.getElementById('mainContent');

const audioUrl = "Music/Romantic_Happy_Birthday.mp3"; 
const audio = new Audio(audioUrl);
window.addEventListener('load', () => {
  setTimeout(() => {
    loader.classList.add('fade-out');
    mainContent.classList.add('show');
    
    setTimeout(() => {
      loader.style.display = 'none';
    }, 500);
  }, 3000); 
});

candle.addEventListener('click', () => {
  if (!candle.classList.contains('extinguished')) {
    candle.classList.add('extinguished');
    stepText.innerHTML = "May all your wishes come true! 🎉";
    audio.play().catch(e => console.log("Audio playback blocked."));

    var duration = 3 * 1000;
    var end = Date.now() + duration;

    (function frame() {
      confetti({ particleCount: 4, angle: 60, spread: 60, origin: { x: 0, y: 0.8 } });
      confetti({ particleCount: 4, angle: 120, spread: 60, origin: { x: 1, y: 0.8 } });
      if (Date.now() < end) { requestAnimationFrame(frame); }
    }());
  } else {
    candle.classList.remove('extinguished');
    stepText.innerHTML = "Close your eyes, make a wish... then blow!";
    audio.pause(); 
    audio.currentTime = 0; 
  }
});