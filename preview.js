'use strict';
const $=id=>document.getElementById(id);
const track=$('gallery-track'),panels=[...track.children],dots=[...$('gallery-dots').children];
const names=panels.map(panel=>panel.querySelector('h2').textContent);
let current=0,requested=null,pending=0;
function show(i){
 current=i;
 $('gallery-count').textContent=String(i+1).padStart(2,'0')+' / '+String(panels.length).padStart(2,'0');
 $('gallery-announcement').textContent=names[i]+' · case '+(i+1)+' of '+panels.length;
 $('gallery-prev').disabled=i===0;$('gallery-next').disabled=i===panels.length-1;
 dots.forEach((b,k)=>{if(k===i)b.setAttribute('aria-current','true');else b.removeAttribute('aria-current');});
 panels.forEach((p,k)=>{p.querySelector('a').tabIndex=k===i?0:-1;});
}
function sync(){
 const i=Math.max(0,Math.min(panels.length-1,Math.round(track.scrollLeft/(track.clientWidth||1))));
 if(requested===i)requested=null;
 if(requested===null&&i!==current)show(i);
}
function go(i){
 i=Math.max(0,Math.min(panels.length-1,i));
 requested=i;show(i);
 track.scrollTo({left:panels[i].offsetLeft,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});
 clearTimeout(pending);pending=setTimeout(()=>{requested=null;sync();},650);
}
$('gallery-prev').onclick=()=>go(current-1);$('gallery-next').onclick=()=>go(current+1);
dots.forEach((b,i)=>b.onclick=()=>go(i));
track.addEventListener('scroll',sync,{passive:true});
track.addEventListener('pointerdown',()=>{requested=null;clearTimeout(pending);},{passive:true});
track.addEventListener('keydown',e=>{
 if(!['Home','End','ArrowLeft','ArrowRight'].includes(e.key))return;
 e.preventDefault();go(e.key==='Home'?0:e.key==='End'?panels.length-1:current+(e.key==='ArrowRight'?1:-1));
});
new ResizeObserver(()=>track.scrollTo({left:panels[current].offsetLeft,behavior:'instant'})).observe(track);
show(0);
