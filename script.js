const notify = document.getElementById("notify");
const songs = document.getElementById("songs");
const playerScreen = document.getElementById("playerScreen");
const audioPlayer = document.getElementById("audioPlayer");
const currentSong = document.getElementById("currentSong");
const readButton = document.getElementById("readButton");
const loveScreen = document.getElementById("loveScreen");

// Bildirim tıklama
notify.addEventListener("click", () => {
  notify.style.display = "none";   // Bildirimi gizle
  songs.style.display = "flex";    // Şarkı seçim ekranını göster
});

// Şarkı seçimi
document.querySelectorAll(".song-vert").forEach(song => {
  song.addEventListener("click", () => {
    document.querySelectorAll(".song-vert").forEach(s => s.classList.remove("active"));
    song.classList.add("active");

    const audioSrc = song.getAttribute("data-audio");
    const title = song.getAttribute("data-title");

    audioPlayer.src = audioSrc;
    currentSong.textContent = title;

    songs.style.display = "none";
    playerScreen.style.display = "block";

    audioPlayer.play();
  });
});

// Okudum butonu
readButton.addEventListener("click", () => {
  playerScreen.style.display = "none";
  loveScreen.style.display = "flex";
});
