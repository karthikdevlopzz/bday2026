/* ===== AMMA — a little film (refined). Natural scrolling: nothing is pinned or locked by JS. =====
   SONG MAP (43.2s, loops): 0–14s quiet build · 15s DROP · 28s lift · 37s peak.
   The song starts at 9s so the drop (15s) lands 6s after the visitor taps → "HAPPY BIRTHDAY." */
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const rm=matchMedia('(prefers-reduced-motion: reduce)').matches;if(rm)document.body.classList.add('rm');
const song=$('#song'),note=$('#note'),START=9,DROP=15;
const PHOTOS=['01-amma-peach-saree-mall','02-amma-cheek-pinch','03-amma-red-saree-with-son','04-cake-feeding-appa','05-cake-feeding-amma','06-terrace-golden-hour'].map(n=>`assets/images/${n}.jpg`);
gsap.registerPlugin(ScrollTrigger);
const lenis=rm?null:new Lenis({lerp:.12});
if(lenis){lenis.on('scroll',ScrollTrigger.update);gsap.ticker.add(t=>lenis.raf(t*1000));gsap.ticker.lagSmoothing(0);lenis.stop()}
document.documentElement.style.overflow='hidden';           /* only until the first tap */
/* ---- music: one element, never restarted by scrolling ---- */
const warn=m=>{note.textContent=m;note.hidden=false};
const play=()=>song.play().catch(()=>warn('The song couldn’t start — press Play.'));
song.addEventListener('error',()=>warn('Song not found at assets/audio/amma-song.mp3'));
song.addEventListener('play',()=>$('#pp').textContent='Pause');song.addEventListener('pause',()=>$('#pp').textContent='Play');
$('#pp').onclick=()=>song.paused?play():song.pause();
$('#mu').onclick=()=>{song.muted=!song.muted;$('#mu').textContent=song.muted?'Unmute':'Mute'};
const duck=v=>gsap.to(song,{volume:v,duration:1.5,overwrite:true});
/* ---- opening: ~9 seconds total, and the page is scrollable the whole time ---- */
$('#begin').onclick=()=>{song.currentTime=START;play();$('.ctl').classList.add('on');
  document.documentElement.style.overflow='';if(lenis)lenis.start();
  gsap.to('#begin',{opacity:0,duration:.5,onComplete:()=>$('#begin').remove()});
  if(rm)return;const d=DROP-START;
  gsap.timeline()
    .to('.hero',{clipPath:'inset(0 0 0% 0)',duration:1.2,ease:'power3.out'},0)
    .to('.l1',{clipPath:'inset(0 0% 0 0)',duration:1.3,ease:'power2.inOut'},.35)
    .to('.l2',{opacity:1,duration:.8},.9)
    .to('.l1,.l2',{opacity:0,duration:.5},d-.9)
    .to('.hb .m>span',{y:0,yPercent:0,duration:.9,ease:'expo.out',stagger:.12,startAt:{yPercent:105}},d)      /* the drop */
    .to('.yap',{opacity:1,duration:.9},d+1.6).to('.cue',{opacity:.8,duration:.8},d+2.4);
};
/* ---- scenes: every animation is bound to scroll position or fires once on entry ---- */
$$('[data-split]').forEach(el=>el.innerHTML=el.innerHTML.split(' ').map(w=>`<span class="w">${w}</span>`).join(' '));
if(!rm){
  const rv=(el,from,d=1,start='top 85%')=>gsap.fromTo(el,{clipPath:from},{clipPath:'inset(0% 0% 0% 0%)',duration:d,ease:'power3.out',scrollTrigger:{trigger:el,start,once:true}});
  const sc=(trg,s,e,x={})=>({trigger:trg,start:s,end:e,scrub:.4,...x});
  gsap.to('#s1 .w',{opacity:1,stagger:.1,ease:'none',scrollTrigger:sc('#s1 p','top 80%','bottom 55%')});
  rv('#s1 .sm','inset(100% 0 0 0)',1.1);gsap.fromTo('#s1 .sm img',{yPercent:-6},{yPercent:0,ease:'none',scrollTrigger:sc('#s1','top bottom','bottom top')});
  /* screams: one short hard-cut, fired once as the section enters — never blocks scrolling */
  const cut=gsap.timeline({paused:true}).set('.pic',{visibility:'visible'}).set('.w1',{opacity:1}).to({},{duration:.8})
    .set('.w1',{opacity:0}).set('.w2',{opacity:1}).fromTo('.pic .fig',{scale:1},{scale:1.06,duration:.25,ease:'steps(3)'},'<');
  ScrollTrigger.create({trigger:'#s2',start:'top 55%',once:true,onEnter:()=>cut.play()});
  rv('.heaven','inset(100% 0 0 0)',1.2,'top 85%');gsap.fromTo('.heaven',{backgroundPositionY:'20%'},{backgroundPositionY:'80%',ease:'none',scrollTrigger:sc('#s3','top bottom','bottom top')});
  rv('.fd','inset(0 0 100% 0)',1.2,'top 80%');gsap.fromTo('.fd img',{yPercent:-6},{yPercent:0,ease:'none',scrollTrigger:sc('.fd','top bottom','bottom top')});rv('.food','inset(0 100% 0 0)',1.2,'top 85%');
  /* presence: pan + letter-spacing follow the scrollbar; the photo is held with CSS sticky, not JS pinning */
  gsap.timeline({scrollTrigger:sc('#s4','top top','bottom bottom',{scrub:.6})})
    .to('.pan',{x:'-50vw',ease:'none',duration:3},0).to('.cw',{opacity:1,letterSpacing:'.12em',duration:1.2},.2)
    .fromTo('.cy',{opacity:0,letterSpacing:'.45em'},{opacity:1,letterSpacing:'-.03em',duration:1.2},1.4).to('.pan img',{filter:'brightness(.68) contrast(1.15) saturate(.85)',duration:1},2);
  gsap.from('#s5 h2 .m>span',{yPercent:105,duration:1,ease:'expo.out',stagger:.12,scrollTrigger:{trigger:'#s5 h2',start:'top 85%',once:true}});
  $$('.fx li').forEach((li,i)=>rv(li,i%2?'inset(0 0 0 100%)':'inset(0 100% 0 0)',.9,'top 92%'));
  /* climax: quiet. The portrait fades in once; each line is revealed as it arrives, at your speed */
  rv('#s6 .stk .fig','inset(0 0 0 100%)',1.6,'top 70%');$$('.q').forEach(q=>rv(q,'inset(0 100% 0 0)',1.4,'top 82%'));
  ScrollTrigger.create({trigger:'#s6',start:'top 50%',end:'bottom 60%',onEnter:()=>duck(.4),onLeave:()=>duck(1),onEnterBack:()=>duck(.4),onLeaveBack:()=>duck(1)});
  $$('.f').forEach(f=>rv(f,'inset(100% 0 0 0)',1,'top 85%'));
}
/* ---- final reveal: song re-cued so its drop lands on "HAPPY BIRTHDAY, AMMA." ---- */
let rows=[];
$('#last').onclick=()=>{gsap.to('.fh',{opacity:1,duration:1.2,delay:.4});
  let done=false,ready=false;const go=()=>{if(done)return;done=true;reveal()};
  if(!song.paused&&!song.error){gsap.to(song,{volume:0,duration:.3,overwrite:true,onComplete:()=>{song.currentTime=DROP-4.6;ready=true;gsap.to(song,{volume:1,duration:.5})}});
    const iv=setInterval(()=>{if(ready&&song.currentTime>=DROP-.15){clearInterval(iv);go()}},20);setTimeout(()=>{clearInterval(iv);go()},7000)}
  else setTimeout(go,4600)};
function reveal(){const s=PHOTOS.concat(PHOTOS);[$('.r1'),$('.r2')].forEach((r,k)=>r.innerHTML=s.slice(k*2,k*2+12).map(p=>`<img src="${p}" alt="" height="200" width="150">`).join(''));
  gsap.timeline().set('.final',{visibility:'visible'}).to('.fh',{opacity:0,duration:.3},0)
    .to('.final',{clipPath:'circle(150% at 50% 50%)',duration:1.8,ease:'expo.out'},0)
    .to('.ft .m>span',{y:0,yPercent:0,duration:1.1,ease:'expo.out',stagger:.12,startAt:{yPercent:105}},.15)
    .to('.row',{opacity:.5,duration:2.5},.4).to('.sig',{opacity:1,duration:2},1.8);
  if(!rm)rows=[gsap.fromTo('.r1',{xPercent:0},{xPercent:-50,duration:90,ease:'none',repeat:-1}),gsap.fromTo('.r2',{xPercent:-50},{xPercent:0,duration:90,ease:'none',repeat:-1})]}
$('#back').onclick=()=>gsap.to('.final',{clipPath:'circle(0% at 50% 50%)',duration:.7,ease:'power3.inOut',onComplete:()=>{rows.forEach(r=>r.kill());gsap.set('.final',{visibility:'hidden'});gsap.set('.ft .m>span',{yPercent:105});gsap.set('.sig,.row,.fh',{opacity:0})}});
/* ---- click-to-expand + cursor ---- */
const lb=$('#lb');$$('.ph').forEach(i=>i.onclick=()=>{lb.querySelector('img').src=i.src;lb.classList.add('on')});lb.onclick=()=>lb.classList.remove('on');
if(matchMedia('(pointer:fine)').matches&&!rm){const c=$('#cur');addEventListener('mousemove',e=>gsap.to(c,{x:e.clientX,y:e.clientY,duration:.3}));document.addEventListener('mouseover',e=>c.classList.toggle('big',!!e.target.closest('.ph,button')))}
