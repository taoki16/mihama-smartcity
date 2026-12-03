const video = document.getElementById('myVideo');
const playOverlay = document.getElementById('playOverlay');
const pauseButton = document.getElementById('pauseButton');
const rewindButton = document.getElementById('rewindButton');
const stopButton = document.getElementById('stopButton');
const exitButton = document.getElementById('exitButton');
const muteButton = document.getElementById('muteButton');
const seekBar = document.getElementById('seekBar');
const volumeBar = document.getElementById('volumeBar');
const timeDisplay = document.getElementById('timeDisplay');
const container = document.getElementById('videoContainer');

function formatTime(seconds) {
    const min = Math.floor(seconds / 60);
    const sec = Math.floor(seconds % 60);
    return `${min}:${sec.toString().padStart(2, '0')}`;
}

playOverlay.addEventListener('click', () => {
    video.volume = 0.5;
    volumeBar.value = 0.5;
    video.muted = false;
    muteButton.innerText = "消音 🔇";
    video.play();
    container.classList.add('has-started');
    seekBar.max = video.duration;
});

function updateTimeDisplay() {
    const current = formatTime(video.currentTime);
    const duration = formatTime(video.duration || 0);
    timeDisplay.innerText = `${current} / ${duration}`;
}

video.addEventListener('timeupdate', () => {
    seekBar.value = video.currentTime;
    updateTimeDisplay();
});

seekBar.addEventListener('input', () => { video.currentTime = seekBar.value; });

volumeBar.addEventListener('input', () => {
    video.volume = volumeBar.value;
    muteButton.innerText = video.volume > 0 ? "消音 🔇" : "解除 🔊";
});

muteButton.addEventListener('click', () => {
    video.muted = !video.muted;
    muteButton.innerText = video.muted ? "解除 🔊" : "消音 🔇";
    volumeBar.value = video.muted ? 0 : (video.volume || 0.5);
});

pauseButton.addEventListener('click', () => {
    if (video.paused) { video.play(); } else { video.pause(); }
});

rewindButton.addEventListener('click', () => {
    video.currentTime = Math.max(0, video.currentTime - 10);
});

stopButton.addEventListener('click', () => {
    video.pause();
    video.currentTime = 0;
    container.classList.remove('has-started');
});

exitButton.addEventListener('click', () => {
    if (window.history.length > 1) { window.history.back(); }
    else { window.location.href = "about:blank"; }
});

video.addEventListener('loadedmetadata', updateTimeDisplay);

// --------------------------------------------------
// 【追加機能】動画画面のクリック / タッチで再生・停止を切替
// --------------------------------------------------
function toggleVideoPlay() {
    // 初回の「動画を再生する」オーバーレイが表示されている最中は動作させない
    if (!container.classList.contains('has-started')) return;

    if (video.paused) {
        video.play();
    } else {
        video.pause();
    }
}

// PCのマウスクリック時の処理
video.addEventListener('click', toggleVideoPlay);

// スマホの画面タッチ時の処理
video.addEventListener('touchstart', (e) => {
    // タッチ時のデフォルト動作によるスクロールなどの干渉を回避
    toggleVideoPlay();
});