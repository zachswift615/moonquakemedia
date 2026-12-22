'use strict';
const $=id=>document.getElementById(id);
const song=$('audio'),toggle=$('play'),seek=document.querySelector('.scrub input');
const peaks=JSON.parse(song.dataset.peaks);
const wave=document.querySelector('canvas'), ink=wave.getContext('2d');
const hero=document.querySelector('.film video');
let duration=Number(song.dataset.duration);
function time(n){return Math.floor(n/60)+':'+String(Math.floor(n%60)).padStart(2,'0')}
function draw(){
 const w=wave.clientWidth,h=wave.clientHeight,scale=window.devicePixelRatio||1;
 wave.width=Math.round(w*scale);wave.height=Math.round(h*scale);
 ink.scale(scale,scale);
 const count=Math.max(1,Math.floor(w/4)),progress=seek.value/1000;
 for(let i=0;i<count;i++){
  let peak=0;
  for(let k=Math.floor(i*peaks.length/count);k<Math.ceil((i+1)*peaks.length/count);k++)peak=Math.max(peak,peaks[k]);
  const bar=Math.max(3,peak*h/100);
  ink.fillStyle=i/count<=progress?'#ff794a':'#a49f9a';
  ink.fillRect(i*w/count,(h-bar)/2,2.5,bar);
 }
}
function update(){
 const now=song.currentTime||0;
 seek.value=duration?now*1000/duration:0;
 $('time').textContent=time(now)+' / '+time(duration);
 seek.setAttribute('aria-valuetext',time(now)+' of '+time(duration));draw();
}
function reflect(){
 const isPaused=song.paused;
 toggle.textContent=isPaused?'▶':'Ⅱ';
 toggle.setAttribute('aria-label',isPaused?'Play demo track':'Pause demo track');
}
function play(){
 $('note').textContent='';
 song.play().catch(e=>{if(e.name!=='AbortError')$('note').textContent='Playback unavailable. Try reloading the page.'});
}
toggle.onclick=()=>song.paused?play():song.pause();
song.onloadedmetadata=()=>{duration=song.duration;update()};
song.onplay=song.onpause=reflect;song.ontimeupdate=update;
seek.oninput=()=>{song.currentTime=seek.value*duration/1000;update()};
new ResizeObserver(draw).observe(wave);
update();reflect();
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
