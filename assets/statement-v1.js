/* statement-v1: homepage line above Featured Commissions. Inserted after the app has hydrated, or the redraw would remove it. */
(function(){
  var TEXT='The studio collectors and racers call when a car has to be exactly right.';
  function start(){var w=document.getElementById('work');if(!w)return false;if(w.querySelector('.ws-row'))return true;var h=w.querySelector('.work-head');if(!h)return false;var d=document.createElement('div');d.className='wrap work-head ws-row';var p=document.createElement('p');p.className='work-statement';p.textContent=TEXT;d.appendChild(p);h.parentNode.insertBefore(d,h);return true}
  function hydrated(){var s=document.getElementById('pricing');return s&&Object.keys(s).some(function(k){return k.indexOf('__react')===0})}
  var n=0;(function poll(){if(hydrated()||n>80){setTimeout(function(){if(!start()){var k=0,t=setInterval(function(){if(start()||++k>40)clearInterval(t)},150)}},200);return}n++;setTimeout(poll,100)})();
})();
