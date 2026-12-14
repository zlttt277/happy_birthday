const player = document.getElementById('player');
const startBtn = document.getElementById('startBtn');
const playIcon = document.getElementById('playIcon');

startBtn.addEventListener('click', () => {
    if (player.paused) {
        player.play();
    }
    else {
        player.pause();
    }
});

player.addEventListener('play', () => {
    playIcon.textContent = '⏸';
});

player.addEventListener('pause', () => {
    playIcon.textContent = '▶︎';
});