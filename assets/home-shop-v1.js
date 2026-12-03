/* home-shop-v1: slides the homepage shop cards left on a timer; stops while someone is using it */
(function(){
  var sec=document.getElementById('shop');if(!sec)return;
  var track=sec.querySelector('[data-hs-track]');if(!track)return;
  var slides=track.children,dots=[].slice.call(sec.querySelectorAll('[data-hs-dot]'));
  var n=slides.length,i=0,timer=null,hold=0,seen=false,WAIT=6000;
  var reduce=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
  function mark(k){dots.forEach(function(d,j){d.classList.toggle('is-on',j===k)})}
  function go(k,smooth){i=(k+n)%n;track.scrollTo({left:i*track.clientWidth,behavior:smooth===false?'auto':'smooth'});mark(i)}
  function tick(){if(Date.now()<hold||!seen||document.hidden)return;go(i+1)}
  function start(){if(reduce||timer)return;timer=setInterval(tick,WAIT)}
  function pause(){hold=Date.now()+15000}
  dots.forEach(function(d,j){d.addEventListener('click',function(){pause();go(j)})});
  var t;track.addEventListener('scroll',function(){clearTimeout(t);t=setTimeout(function(){i=Math.round(track.scrollLeft/Math.max(1,track.clientWidth));mark(i)},80)},{passive:true});
  ['pointerdown','touchstart','wheel','focusin'].forEach(function(e){track.addEventListener(e,pause,{passive:true})});
  track.addEventListener('mouseenter',function(){hold=Date.now()+600000});
  track.addEventListener('mouseleave',function(){hold=Date.now()+2000});
  if('IntersectionObserver' in window){new IntersectionObserver(function(es){es.forEach(function(e){seen=e.isIntersecting&&e.intersectionRatio>.5})},{threshold:[0,.5,1]}).observe(track)}else seen=true;
  window.addEventListener('resize',function(){go(i,false)});
  start();
})();
