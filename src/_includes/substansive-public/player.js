'use strict';
const $=id=>document.getElementById(id);
const song=$('audio'),toggle=$('play'),seek=document.querySelector('.scrub input');
const tracks=[...document.querySelectorAll('.track')];
const wave=document.querySelector('canvas'), ink=wave.getContext('2d');
const video=document.querySelector('.panel'),hero=document.querySelector('.film video');
let peaks=[],active=-1,length=0;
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
 seek.value=length?now*1000/length:0;
 $('time').textContent=time(now)+' / '+time(length);
 seek.setAttribute('aria-valuetext',time(now)+' of '+time(length));draw();
}
function reflect(){
 const isPaused=song.paused;
 toggle.textContent=isPaused?'▶':'Ⅱ';
 toggle.setAttribute('aria-label',(isPaused?'Play ':'Pause ')+$('current').textContent);
}
function play(){
 video.pause();
 song.play().catch(e=>{if(e.name!=='AbortError')$('note').textContent='Playback unavailable. Try reloading the page.'});
}
function select(i){
 song.pause();active=i;
 tracks.forEach((t,j)=>t.setAttribute('aria-pressed',String(i===j)));
 const t=tracks[i].dataset;
 song.src=t.src;length=+t.duration;peaks=JSON.parse(t.peaks);
 $('current').textContent=t.title;$('note').textContent=t.note;
 update();reflect();
}
tracks.forEach((t,i)=>t.onclick=()=>{if(i!==active)select(i);song.paused?play():song.pause()});
toggle.onclick=()=>song.paused?play():song.pause();
song.onloadedmetadata=()=>{length=song.duration;update()};
song.onplay=song.onpause=reflect;song.ontimeupdate=update;
seek.oninput=()=>{song.currentTime=seek.value*length/1000;update()};
video.onplay=()=>song.pause();
new ResizeObserver(draw).observe(wave);
select(0);
if(hero){
 const button=$('motion');
 const set=()=>{button.textContent=hero.paused?'Play film':'Pause film'};
 hero.onplay=hero.onpause=set;
 button.onclick=()=>hero.paused?hero.play().catch(set):hero.pause();


 set();
}
