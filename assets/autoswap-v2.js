/* autoswap-v2: longer pause before each turn. v1: photos with a second photo or clip take turns showing it on their own while on screen,
   then go back. Any hover or touch stops the turns; they start again after a few idle seconds.
   Pages register items with CDAuto.add(element, on, off, isClip). */
(function(){
  if(window.CDAuto)return;
  var items=[],idx=0,timer=null,resume=null,busy=false,cur=null;
  var HOLD=2400,CLIP=4000,GAP=2000,ROUND=3500,WAIT=4000;
  var reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
  var io='IntersectionObserver' in window?new IntersectionObserver(function(es){es.forEach(function(e){
    var it=items.filter(function(i){return i.el===e.target})[0];if(!it)return;it.vis=e.isIntersecting;
    if(!it.vis&&cur===it){it.off();cur=null;clearTimeout(timer);timer=null}
    start()})},{threshold:.6}):null;
  function next(){
    timer=null;if(busy||document.hidden)return;
    var vis=items.filter(function(i){return i.vis});if(!vis.length)return;
    if(idx>=vis.length)idx=0;var it=vis[idx++];cur=it;it.on();
    timer=setTimeout(function(){it.off();cur=null;timer=setTimeout(next,idx>=vis.length?ROUND:GAP)},it.clip?CLIP:HOLD);
  }
  function start(){if(reduce||timer||busy)return;timer=setTimeout(next,GAP)}
  function halt(){clearTimeout(timer);timer=null;if(cur){cur.off();cur=null}}
  function user(){busy=true;clearTimeout(resume);halt()}
  function idle(){clearTimeout(resume);resume=setTimeout(function(){busy=false;start()},WAIT)}
  document.addEventListener('visibilitychange',function(){if(document.hidden)halt();else start()});
  window.CDAuto={add:function(el,on,off,clip){
    var it={el:el,on:on,off:off,clip:!!clip,vis:false};items.push(it);
    ['mouseenter','touchstart'].forEach(function(t){el.addEventListener(t,user,{passive:true})});
    ['mouseleave','touchend','touchcancel'].forEach(function(t){el.addEventListener(t,idle,{passive:true})});
    if(io)io.observe(el);
  }};
})();
