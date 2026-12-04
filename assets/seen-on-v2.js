/* seen-on-v2: adds "As seen on ..." under the project title in the hero, from window.SEEN_ON */
(function(){
  var d=window.SEEN_ON;if(!d)return;var tries=0;
  (function place(){
    var host=document.querySelector('.art-hero-copy')||document.querySelector('.pj-hero-copy')||document.querySelector('.pj-hero');
    if(!host&&tries++<40)return setTimeout(place,100);
    if(!host||document.querySelector('.seen-on2'))return;
    var e=function(t){var x=document.createElement('div');x.textContent=t;return x.innerHTML};
    var a=document.createElement('a');a.className='seen-on2';a.href=d.href;a.target='_blank';a.rel='noopener noreferrer';
    a.innerHTML='<span class="seen-on2-k">'+e(d.kicker||'As seen on')+'</span><span class="seen-on2-n">'+e(d.name)+'</span><span class="seen-on2-a" aria-hidden="true">↗</span>';
    var wrap=document.createElement('div');wrap.className='seen-on2-wrap';wrap.appendChild(a);var tag=host.querySelector('.art-tag,.pj-tagline');if(tag){tag.parentNode.replaceChild(wrap,tag)}else host.appendChild(wrap);
  })();
})();
