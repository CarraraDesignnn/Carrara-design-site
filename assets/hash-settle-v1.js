/* hash-settle-v1: when a link lands on a section (#scale-models), keep it in place while the
   prints above it finish loading. Stops as soon as the visitor scrolls or taps. */
(function(){
  var id=location.hash.slice(1);if(!id)return;
  var done=false;function stop(){done=true}
  ['wheel','touchstart','keydown','mousedown'].forEach(function(e){addEventListener(e,stop,{passive:true,once:true})});
  function go(){if(done)return;var el=document.getElementById(id);if(el)el.scrollIntoView({block:'start'})}
  [150,400,800,1400,2200,3200].forEach(function(t){setTimeout(go,t)});
  addEventListener('load',function(){setTimeout(go,50)});
  var cur=document.querySelector('[data-drop-current]');
  if(cur&&'MutationObserver' in window){var mo=new MutationObserver(function(){requestAnimationFrame(go)});mo.observe(cur,{childList:true,subtree:true});setTimeout(function(){mo.disconnect()},4000)}
})();
