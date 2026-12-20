const audio = document.querySelector("audio");
const sound = document.querySelector("#sound");
const play = document.querySelector("#play");
const vinyl = document.querySelector("#record");
const statusBox = document.querySelector("[role=status]");
const reduced = matchMedia("(prefers-reduced-motion: reduce)");
const backdrop = document.querySelector(".backdrop");
const form = document.querySelector("form");
const playlist = document.querySelector("#playlist");
const position = document.querySelector("#position");
const elapsed = document.querySelector("#elapsed");
const lengthLabel = document.querySelector("#length");
const wave = document.querySelector("#wave");
const brush = wave.getContext("2d");
let selected = 0;
let dragging = false;
let lastAngle = 0;
let frame;

function clock(seconds) {
  return (
    Math.floor(seconds / 60) +
    ":" +
    String(Math.floor(seconds % 60)).padStart(2, "0")
  );
}
const rows = tracks.map((track, index) => {
  const button = document.createElement("button");
  button.className = "song";
  button.setAttribute("aria-label", track.title);
  button.innerHTML =
    '<span class="number"></span><span class="window"><span class="ticker"></span></span><span class="runtime"></span>';
  button.querySelector(".number").textContent = String(index + 1).padStart(
    2,
    "0",
  );
  button.querySelector(".runtime").textContent = clock(
    Math.round(track.duration),
  );
  const ticker = button.querySelector(".ticker");
  for (let repeat = 0; repeat < 2; repeat++) {
    const title = document.createElement("span");
    title.textContent = track.title;
    ticker.append(title);
  }
  button.onclick = () => {
    if (index === selected) toggle();
    else selectSong(index);
  };
  playlist.append(button);
  return button;
});

function configureTrack(index) {
  selected = (index + tracks.length) % tracks.length;
  rows.forEach((button, i) =>
    button.setAttribute("aria-pressed", String(i === selected)),
  );
  const track = tracks[selected];
  position.max = track.duration;
  vinyl.setAttribute("aria-valuemax", track.duration);
  lengthLabel.textContent = clock(Math.round(track.duration));
}
function selectSong(index) {
  configureTrack(index);
  audio.src = "assets/" + tracks[selected].file;
  updateTime();
  draw();
  startPlayback();
}
document.querySelector("#previous").onclick = () => selectSong(selected - 1);
document.querySelector("#next").onclick = () => selectSong(selected + 1);
audio.onended = () => selectSong(selected + 1);

function updateTime() {
  position.value = audio.currentTime;
  elapsed.textContent = clock(audio.currentTime);
  position.setAttribute("aria-valuetext", elapsed.textContent);
  vinyl.setAttribute("aria-valuenow", audio.currentTime.toFixed(2));
}
function draw() {
  const track = tracks[selected];
  const current = Math.floor(
    (audio.currentTime / track.duration) * track.levels.length,
  );
  const levels = track.levels;
  brush.clearRect(0, 0, wave.width, wave.height);
  for (let bar = 0; bar < 97; bar++) {
    const offset = reduced.matches
      ? Math.floor((bar * levels.length) / 97)
      : (current + bar - 48 + levels.length) % levels.length;
    const height = 6 + parseInt(levels[offset], 16) * 11;
    brush.fillStyle = bar === 48 ? "#fff9d4" : bar < 48 ? "#ffcb70" : "#ce3b38";
    brush.fillRect(bar * 10, 90 - height / 2, 6, height);
  }
  if (!reduced.matches || dragging || audio.paused) {
    vinyl.style.setProperty("--spin", audio.currentTime * 90 + "deg");
  }
  if (!audio.paused && !reduced.matches) {
    const strength = parseInt(levels[current % levels.length], 16);
    vinyl.style.setProperty("--glow", 45 + strength * 4 + "px");
  }
}
function animate() {
  draw();
  if (!audio.paused && !reduced.matches && !document.hidden && !dragging)
    frame = requestAnimationFrame(animate);
}
function sync() {
  cancelAnimationFrame(frame);
  vinyl.style.removeProperty("--glow");
  sound.setAttribute("aria-pressed", String(!audio.paused));
  sound.querySelector("b").textContent = audio.paused
    ? "Sound off"
    : "Sound on";
  play.textContent = audio.paused ? "Play track" : "Pause track";
  playlist.classList.toggle("playing", !audio.paused);
  animate();
}
async function startPlayback() {
  statusBox.textContent = "";
  try {
    await audio.play();
  } catch (error) {
    if (error.name === "AbortError") return;
    sync();
    if (error.name === "NotAllowedError")
      sound.querySelector("b").textContent = "Play music";
    else statusBox.textContent = "Track unavailable. Try another song.";
  }
}
function toggle() {
  if (audio.paused) startPlayback();
  else audio.pause();
}
sound.onclick = play.onclick = toggle;
audio.onplay = audio.onpause = sync;
audio.ontimeupdate = updateTime;
reduced.onchange = sync;
document.addEventListener("visibilitychange", sync);
function seek(time) {
  const duration = tracks[selected].duration;
  audio.currentTime = (time + duration) % duration;
  updateTime();
  draw();
}
position.oninput = () => {
  audio.currentTime = Number(position.value);
  updateTime();
  draw();
};
configureTrack(0);
audio.volume = 0.38;
sync();
startPlayback();
function angle(event) {
  const box = vinyl.getBoundingClientRect();
  return Math.atan2(
    event.clientY - box.top - box.height / 2,
    event.clientX - box.left - box.width / 2,
  );
}
vinyl.onpointerdown = (event) => {
  if (!event.isPrimary || event.button !== 0) return;
  vinyl.setPointerCapture(event.pointerId);
  dragging = true;
  lastAngle = angle(event);
};
vinyl.onpointermove = (event) => {
  if (!dragging || !event.isPrimary) return;
  const next = angle(event);
  const delta = next - lastAngle;
  seek(
    audio.currentTime +
      (Math.atan2(Math.sin(delta), Math.cos(delta)) * 2) / Math.PI,
  );
  lastAngle = next;
};
vinyl.onlostpointercapture = () => {
  dragging = false;
  sync();
};
vinyl.onkeydown = (event) => {
  const steps = { ArrowLeft: -1, ArrowDown: -1, ArrowRight: 1, ArrowUp: 1 };
  if (event.key in steps) {
    event.preventDefault();
    seek(audio.currentTime + steps[event.key]);
  }
};
window.addEventListener(
  "scroll",
  () => {
    backdrop.style.translate = reduced.matches
      ? "0"
      : "0 " + Math.min(window.scrollY, innerHeight) * 0.13 + "px";
  },
  { passive: true },
);
const today = new Date();
today.setMinutes(today.getMinutes() - today.getTimezoneOffset());
form.elements.date.min = today.toISOString().slice(0, 10);
form.onsubmit = (event) => {
  event.preventDefault();
  const data = new FormData(form);
  const message = [
    "Hi Robert! This is " + data.get("client").trim() + ".",
    "Are you available for my event?",
    data.get("eventType"),
    data.get("date"),
    data.get("venue").trim(),
    data.get("details").trim(),
  ]
    .filter(Boolean)
    .join("\n");
  window.open(
    "https://wa.me/12106217580?text=" + encodeURIComponent(message),
    "_blank",
    "noopener,noreferrer",
  );
};

const viewer = document.querySelector("dialog");
const photos = Array.from(document.querySelectorAll(".photos a"));
let currentPhoto = 0;
function showPhoto(index) {
  currentPhoto = (index + photos.length) % photos.length;
  const original = photos[currentPhoto].querySelector("img");
  const preview = viewer.querySelector("img");
  preview.src = original.src;
  preview.alt = original.alt;
  viewer.querySelector("output").textContent =
    currentPhoto + 1 + " / " + photos.length;
}
photos.forEach((link, index) => {
  link.addEventListener("click", (event) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey)
      return;
    event.preventDefault();
    showPhoto(index);
    viewer.showModal();
  });
});
viewer.querySelector(".close").onclick = () => viewer.close();
viewer.querySelector(".controls button:first-child").onclick = () =>
  showPhoto(currentPhoto - 1);
viewer.querySelector(".controls button:last-child").onclick = () =>
  showPhoto(currentPhoto + 1);
viewer.onkeydown = (event) => {
  if (event.key === "ArrowLeft") showPhoto(currentPhoto - 1);
  if (event.key === "ArrowRight") showPhoto(currentPhoto + 1);
};

const reveal = new IntersectionObserver((entries) => {
  for (const entry of entries) {
    if (entry.isIntersecting) {
      entry.target.classList.add("revealed");
      reveal.unobserve(entry.target);
    }
  }
});
document
  .querySelectorAll(".photos, .split h2, form")
  .forEach((element) => reveal.observe(element));

const canvas = document.querySelector("#embers");
const context = canvas.getContext("2d");
const sparks = Array.from({ length: 105 }, () => ({
  x: Math.random(),
  y: Math.random(),
  speed: 0.035 + Math.random() * 0.11,
  size: 0.5 + Math.random() * 1.5,
}));
function paintSparks(time) {
  const seconds = time / 1000;
  context.clearRect(0, 0, canvas.width, canvas.height);
  context.fillStyle = "#ffd17a";
  for (const spark of sparks) {
    const x = spark.x * canvas.width + Math.sin(seconds + spark.y * 12) * 24;
    const y = (1 - ((spark.y + seconds * spark.speed) % 1)) * canvas.height;
    context.globalAlpha =
      (0.5 + 0.35 * Math.sin(seconds * 2 + spark.x * 20)) *
      Math.min(1, Math.abs(spark.x - 0.5) * 4);
    context.fillRect(x, y, spark.size, spark.size * 1.8);
  }
  sparkFrame = requestAnimationFrame(paintSparks);
}
let sparkFrame;
let stageVisible = false;
function updateStage() {
  cancelAnimationFrame(sparkFrame);
  canvas.width = canvas.clientWidth;
  canvas.height = canvas.clientHeight;
  if (stageVisible && !reduced.matches && !document.hidden)
    sparkFrame = requestAnimationFrame(paintSparks);
}
new IntersectionObserver(([entry]) => {
  stageVisible = entry.isIntersecting;
  updateStage();
}).observe(backdrop);
window.addEventListener("resize", updateStage);
document.addEventListener("visibilitychange", updateStage);
reduced.addEventListener("change", updateStage);
