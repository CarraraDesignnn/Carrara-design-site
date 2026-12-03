/* seen-on-v1: adds an "As seen on ..." link to a project page, from window.SEEN_ON */
(function(){
  var d=window.SEEN_ON;if(!d)return;var tries=0;
  (function place(){
    var grid=document.querySelector('.arc-grid'),facts=document.querySelector('.pj-facts');
    if(!grid&&!facts&&tries++<40)return setTimeout(place,100);
    if(document.querySelector('.seen-on'))return;
    var a=document.createElement('a');a.className='seen-on';a.href=d.href;a.target='_blank';a.rel='noopener noreferrer';
    var e=function(t){var x=document.createElement('div');x.textContent=t;return x.innerHTML};
    a.innerHTML='<span><span class="seen-on-k">'+e(d.kicker||'As seen on')+'</span><span class="seen-on-n">'+e(d.name)+'</span></span><span class="seen-on-a">'+e(d.cta||'View')+' ↗</span>';
    if(grid){grid.parentNode.insertBefore(a,grid);var fit=function(){a.style.maxWidth=grid.getBoundingClientRect().width+'px'};a.style.marginLeft=a.style.marginRight='auto';fit();addEventListener('resize',fit)}else if(facts)facts.insertAdjacentElement('afterend',a);
  })();
})();
