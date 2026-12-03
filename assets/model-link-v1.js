/* model-link-v1: adds an "Official scale model" card to a portfolio page, from window.MODEL_LINK */
(function(){
  var d=window.MODEL_LINK;if(!d)return;
  var tries=0;
  (function place(){
    var main=document.querySelector('main');if(!main)return;
    var before=main.querySelector('.pj-next')||main.querySelector('.arc-nav')||main.querySelector('.pj-cta')||main.querySelector('.art-cta');
    if(!before&&tries++<40)return setTimeout(place,100);
    if(main.querySelector('.pj-model'))return;
    var s=document.createElement('section');s.className='pj-model';
    var e=function(t){var x=document.createElement('div');x.textContent=t;return x.innerHTML};
    s.innerHTML='<a href="'+d.href+'"><span class="pj-model-img"><img src="'+d.img+'" alt="'+e(d.alt||d.title)+'" loading="lazy" decoding="async"></span><span><span class="pj-model-k">'+e(d.kicker||'Official scale model')+'</span><span class="pj-model-t">'+e(d.title)+'</span><span class="pj-model-s">'+e(d.sub)+'</span><span class="pj-model-b">'+e(d.cta||'View in the shop')+'</span></span></a>';
    if(before)before.parentNode.insertBefore(s,before);else main.appendChild(s);
  })();
})();
