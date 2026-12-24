'use strict';
const $ = id => document.getElementById(id);
const song = $('audio');
const sample = $('sample');

function time(n) {
  return Math.floor(n / 60) + ':' + String(Math.floor(n % 60)).padStart(2, '0');
}

// Both transports use the same waveform, seeking and playback behavior.
function player(audio, other, button, clock, note, onState = () => {}) {
  const scrub = audio.parentElement.querySelector('.scrub');
  const seek = scrub.querySelector('input');
  const wave = scrub.querySelector('canvas');
  const ink = wave.getContext('2d');
  let peaks, duration, title;

  function draw() {
    const w = wave.clientWidth, h = wave.clientHeight, scale = window.devicePixelRatio || 1;
    wave.width = Math.round(w * scale);
    wave.height = Math.round(h * scale);
    ink.scale(scale, scale);
    const count = Math.max(1, Math.floor(w / 4));
    for (let i = 0; i < count; i++) {
      const start = Math.floor(i * peaks.length / count);
      const end = Math.ceil((i + 1) * peaks.length / count);
      const bar = Math.max(3, Math.max(...peaks.slice(start, end)) * h / 100);
      ink.fillStyle = i / count <= seek.value / 1000 ? '#ff794a' : '#a49f9a';
      ink.fillRect(i * w / count, (h - bar) / 2, 2.5, bar);
    }
  }

  function update() {
    const now = audio.currentTime || 0;
    seek.value = duration ? now * 1000 / duration : 0;
    clock.textContent = time(now) + ' / ' + time(Math.round(duration));
    seek.setAttribute('aria-valuetext', time(now) + ' of ' + time(Math.round(duration)));
    draw();
  }

  function reflect() {
    button.textContent = audio.paused ? '▶' : 'Ⅱ';
    button.setAttribute('aria-label', (audio.paused ? 'Play ' : 'Pause ') + title);
    onState(!audio.paused);
  }

  function load(data, name) {
    title = name;
    peaks = JSON.parse(data.peaks);
    duration = Number(data.duration);
    note.textContent = '';
    update();
    reflect();
  }

  function play() {
    other.pause();
    note.textContent = '';
    audio.play().catch(error => {
      if (error.name !== 'AbortError') note.textContent = 'Playback unavailable. Try again.';
      reflect();
    });
  }

  button.onclick = () => audio.paused ? play() : audio.pause();
  audio.onloadedmetadata = () => { duration = audio.duration; update(); };
  audio.onplay = () => {
    if (!audio.paused) other.pause();
    reflect();
  };
  audio.onpause = reflect;
  audio.ontimeupdate = update;
  seek.oninput = () => { audio.currentTime = seek.value * duration / 1000; update(); };
  new ResizeObserver(draw).observe(wave);
  return { load, play };
}

player(song, sample, $('play'), $('time'), $('note')).load(song.dataset, 'demo track');

const pads = [...document.querySelectorAll('.patches button')];
const filters = [...document.querySelectorAll('.filters button')];
let queue = pads;
let current;
const audition = player(sample, song, $('audition-play'), $('elapsed'), $('sample-error'), playing => {
  current.querySelector('i').textContent = playing ? 'Ⅱ' : '▶';
  current.setAttribute('aria-label', (playing ? 'Pause ' : 'Play ') + $('patch').textContent);
});

function updatePosition() {
  $('position').textContent = current.dataset.slot + ' · ' + (queue.indexOf(current) + 1) + ' / ' + queue.length;
}

function select(pad, play) {
  if (current) {
    current.removeAttribute('aria-current');
    current.removeAttribute('aria-label');
    current.querySelector('i').textContent = '▶';
  }
  current = pad;
  pad.setAttribute('aria-current', 'true');
  const { slot } = pad.dataset;
  const name = pad.querySelector('span').textContent;
  $('patch').textContent = name;
  updatePosition();
  sample.src = 'media/presets/' + slot + '.mp3';
  audition.load(pad.dataset, name);
  if (play) audition.play();
}

for (const pad of pads) {
  pad.onclick = () => pad === current ? $('audition-play').click() : select(pad, true);
}
for (const filter of filters) {
  filter.onclick = () => {
    if (filter.getAttribute('aria-pressed') === 'true') return;
    for (const item of filters) item.setAttribute('aria-pressed', item === filter);
    const group = filter.textContent;
    for (const pad of pads) pad.hidden = group !== 'All' && pad.dataset.group !== group;
    queue = pads.filter(pad => !pad.hidden);
    if (current.hidden) select(queue[0], !sample.paused);
    else updatePosition();
  };
}
function skip(delta) {
  select(queue[(queue.indexOf(current) + delta + queue.length) % queue.length], true);
}
$('prev').onclick = () => skip(-1);
$('next').onclick = () => skip(1);
sample.onended = () => {
  if (sample.ended && $('advance').checked && current !== queue.at(-1) && song.paused) skip(1);
};
select(queue[0], false);

const hero = document.querySelector('.film video');
// Keep the silent panel independent of the demo track.
if(hero && 'IntersectionObserver' in window){
 const motion=matchMedia('(prefers-reduced-motion: reduce)');
 let inView=false;
 const sync=()=>{
  if(!inView || motion.matches || document.hidden)hero.pause();
  else hero.play().catch(()=>{}); // Keep the poster if autoplay is unavailable.
 };
 new IntersectionObserver(([entry])=>{
  inView=entry.intersectionRatio>=0.25;
  sync();
 },{threshold:0.25}).observe(hero);
 motion.addEventListener('change',sync);
 document.addEventListener('visibilitychange',sync);
}
