const audio = document.getElementById("audio");
const playBtn = document.getElementById("play");
const prevBtn = document.getElementById("prev");
const nextBtn = document.getElementById("next");
const title = document.getElementById("title");
const artist = document.getElementById("artist");
const cover = document.getElementById("cover");
const progress = document.getElementById("progress");
const progressContainer = document.querySelector(".progress-container");
const currentTimeEl = document.getElementById("current-time");
const durationEl = document.getElementById("duration");
const volumeSlider = document.getElementById("volume");
const playlistEl = document.getElementById("playlist");

// 🎵 Your songs here
const songs = [
  {
    title: "Dreams",
    artist: "Artist 1",
    src: "music/song1.mp3",
    cover: "images/cover1.jpg",
  },
  {
    title: "Chill Vibes",
    artist: "Artist 2",
    src: "music/song2.mp3",
    cover: "images/cover2.jpg",
  },
  {
    title: "Night Drive",
    artist: "Artist 3",
    src: "music/song3.mp3",
    cover: "images/cover3.jpg",
  },
];

let songIndex = 0;
let isPlaying = false;

// Load song
function loadSong(song) {
  title.textContent = song.title;
  artist.textContent = song.artist;
  audio.src = song.src;
  cover.src = song.cover;
  updatePlaylistHighlight();
}

// Play / Pause
function playSong() {
  isPlaying = true;
  playBtn.textContent = "⏸";
  audio.play();
  updatePlaylistHighlight();
}

function pauseSong() {
  isPlaying = false;
  playBtn.textContent = "▶";
  audio.pause();
  updatePlaylistHighlight();
}

// Next / Prev
function nextSong() {
  songIndex = (songIndex + 1) % songs.length;
  loadSong(songs[songIndex]);
  playSong();
}

function prevSong() {
  songIndex = (songIndex - 1 + songs.length) % songs.length;
  loadSong(songs[songIndex]);
  playSong();
}

// Progress bar
function updateProgress(e) {
  const { duration, currentTime } = e.srcElement;
  const percent = (currentTime / duration) * 100;
  progress.style.width = `${percent}%`;

  // Time display
  let min = Math.floor(currentTime / 60);
  let sec = Math.floor(currentTime % 60);
  if (sec < 10) sec = `0${sec}`;
  currentTimeEl.textContent = `${min}:${sec}`;

  if (duration) {
    let dMin = Math.floor(duration / 60);
    let dSec = Math.floor(duration % 60);
    if (dSec < 10) dSec = `0${dSec}`;
    durationEl.textContent = `${dMin}:${dSec}`;
  }
}

// Seek
function setProgress(e) {
  const width = this.clientWidth;
  const clickX = e.offsetX;
  const duration = audio.duration;
  audio.currentTime = (clickX / width) * duration;
}

// Volume
volumeSlider.addEventListener("input", (e) => {
  audio.volume = e.target.value;
});

// 🧠 Playlist
function loadPlaylist() {
  playlistEl.innerHTML = ""; // clear previous
  songs.forEach((song, i) => {
    const li = document.createElement("li");
    li.textContent = `${song.title} - ${song.artist}`;
    li.addEventListener("click", () => {
      songIndex = i;
      loadSong(songs[songIndex]);
      playSong();
    });
    playlistEl.appendChild(li);
  });
}

// 🎯 Highlight active song
function updatePlaylistHighlight() {
  const allLi = document.querySelectorAll("#playlist li");
  allLi.forEach((li, i) => {
    li.classList.toggle("active", i === songIndex);
  });
}

// Event listeners
playBtn.addEventListener("click", () => (isPlaying ? pauseSong() : playSong()));
prevBtn.addEventListener("click", prevSong);
nextBtn.addEventListener("click", nextSong);
audio.addEventListener("timeupdate", updateProgress);
progressContainer.addEventListener("click", setProgress);
audio.addEventListener("ended", nextSong); // autoplay
window.addEventListener("load", () => {
  loadSong(songs[songIndex]);
  loadPlaylist();
  updatePlaylistHighlight();
});
