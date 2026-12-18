export function initYouTubeMusic(musicConfig) {
  const toggleBtn = document.getElementById('music-toggle');
  const statusText = document.getElementById('music-status');

  if (!musicConfig?.enabled || !musicConfig?.youtubeVideoId) {
    if (toggleBtn) toggleBtn.style.display = 'none';
    return;
  }

  let player = null;
  let isPlaying = false;
  let playerReady = false;

  // Cargar YouTube IFrame API una sola vez
  if (!window.YT) {
    const tag = document.createElement('script');
    tag.src = 'https://www.youtube.com/iframe_api';
    document.head.appendChild(tag);
  }

  window.onYouTubeIframeAPIReady = () => {
    player = new window.YT.Player('yt-audio-host', {
      height: '1',
      width: '1',
      videoId: musicConfig.youtubeVideoId,
      playerVars: {
        autoplay: 0,
        controls: 0,
        loop: 1,
        playlist: musicConfig.youtubeVideoId,
        playsinline: 1,
      },
      events: {
        onReady: () => {
          playerReady = true;
          player.setVolume(65);
        },
        onStateChange: (event) => {
          if (event.data === window.YT.PlayerState.PLAYING) {
            isPlaying = true;
            toggleBtn.classList.add('is-playing');
            statusText.textContent = 'Pausa · Música';
          } else if (
            event.data === window.YT.PlayerState.PAUSED ||
            event.data === window.YT.PlayerState.ENDED
          ) {
            isPlaying = false;
            toggleBtn.classList.remove('is-playing');
            statusText.textContent = 'Play · Música';
          }
        },
      },
    });
  };

  toggleBtn.addEventListener('click', () => {
    if (!playerReady || !player) return;
    if (isPlaying) {
      player.pauseVideo();
    } else {
      player.playVideo();
    }
  });
}