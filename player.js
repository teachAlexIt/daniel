const players = document.querySelectorAll('.player');

players.forEach((player) => {
  const video = player.querySelector('video');
  const playButton = player.querySelector('.play');
  const message = player.parentElement.querySelector('.playback-message');
  const fullscreenAvailable = document.fullscreenEnabled &&
    typeof video.requestFullscreen === 'function';
  const nativeFullscreen = !fullscreenAvailable &&
    typeof video.webkitEnterFullscreen === 'function';

  if (nativeFullscreen) {
    // On iPhone, starting a non-inline video opens the native player.
    video.playsInline = false;
  }

  video.controls = false;
  playButton.hidden = false;

  function showPlaybackError() {
    playButton.hidden = false;
    message.textContent = 'Видео не загрузилось. Попробуйте ещё раз.';
    message.hidden = false;
  }

  video.addEventListener('playing', () => {
    video.controls = true;
    playButton.hidden = true;
    message.hidden = true;
    players.forEach((otherPlayer) => {
      if (otherPlayer !== player) {
        otherPlayer.querySelector('video').pause();
      }
    });
  });

  video.addEventListener('error', showPlaybackError);

  playButton.addEventListener('click', () => {
    message.hidden = true;
    if (video.error) {
      video.load();
    }

    video.muted = false;
    video.play().catch(showPlaybackError);

    // Both calls must originate from the tap. If fullscreen is refused,
    // the same video keeps playing inline with its native controls.
    if (fullscreenAvailable) {
      video.requestFullscreen().catch(() => {});
    }
  });
});
