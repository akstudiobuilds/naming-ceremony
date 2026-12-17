const music = document.querySelector("#invite-music");
const musicToggle = document.querySelector("#music-toggle");
const musicLabel = musicToggle.querySelector(".music-label");

musicToggle.addEventListener("click", async () => {
  if (music.paused) {
    try {
      await music.play();
      musicToggle.classList.add("is-playing");
      musicToggle.setAttribute("aria-pressed", "true");
      musicToggle.setAttribute("aria-label", "Pause invitation music");
      musicLabel.textContent = "Pause music";
    } catch (error) {
      musicToggle.setAttribute("aria-label", "Music could not be played");
      musicLabel.textContent = "Music unavailable";
      console.error("Unable to play invitation music:", error);
    }
  } else {
    music.pause();
    musicToggle.classList.remove("is-playing");
    musicToggle.setAttribute("aria-pressed", "false");
    musicToggle.setAttribute("aria-label", "Play invitation music");
    musicLabel.textContent = "Play music";
  }
});