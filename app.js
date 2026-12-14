const player = document.getElementById('player');
const startBtn = document.getElementById('startBtn');
const playIcon = document.getElementById('playIcon');
const songTitle = document.getElementById('songTitle');
const pages = document.querySelectorAll('.page[data-song]');

let wantPlay = false;
let currentSong = null;

function switchTo(page) {
    console.log('切换到：', page.dataset.title);
    const song = page.dataset.song;
    if (song === currentSong) return;

    currentSong = song;
    player.src = song;
    songTitle.textContent =page.dataset.title;

    if (wantPlay) player.play();
}

startBtn.addEventListener('click', () => {
    if (player.paused) {
        wantPlay =true;
        player.play();
    }
    else {
        wantPlay = false;
        player.pause();
    }
});

player.addEventListener('play', () => {
    playIcon.textContent = '⏸';
});

player.addEventListener('pause', () => {
    playIcon.textContent = '▶︎';
});

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      switchTo(entry.target);
      startBtn.classList.toggle('on-hero', entry.target.classList.contains('hero'));
    }
  });
}, { threshold: 0.6 });

pages.forEach((page) => observer.observe(page));

switchTo(pages[0]);