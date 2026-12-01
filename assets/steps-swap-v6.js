/* v6: when nobody is touching them, the cards take turns: each shows its second photo and line for a few seconds, then goes back. Any hover or touch stops the cycle; it starts again after a few idle seconds.
   v5: on cards too small for the description, the title swaps to the description along with the photo.
   Hover swap for the "What a Commission Means" cards (mouse hover or a thumb resting on the card).
   Card numbers: 1 = Live Spec Sessions (wide), 2 = Real Design Expertise, 3 = Investment Protection.
   mode 'cover':  this photo is the card's normal face; hover fades it to show the card's own film/photo underneath.
   mode 'reveal': the card's own photo stays as the normal face; hover fades this photo in on top.
   To add a swap, add one line below. */
(function(){
  var SWAPS={
    1:{mode:'cover', src:'/img/step-sessions-still.jpg', pos:'40% 62%'},
    2:{mode:'reveal',src:'/img/step-expertise-hover-2.jpg',pos:'50% 55%'},
    3:{mode:'reveal',src:'/img/step-investment-hover-2.jpg',pos:'50% 58%'}
  };
  var sec=document.getElementById('pricing');if(!sec)return;
  function hydrated(){return Object.keys(sec).some(function(k){return k.indexOf('__react')===0})}
  function ready(fn){var t=0;(function poll(){if(hydrated()||t>60)return setTimeout(fn,150);t++;setTimeout(poll,100)})()}
  ready(function(){
    var media=sec.querySelector('.steps-media');if(!media||media.querySelector('.swap-face'))return;
    var hover=matchMedia('(hover:hover)');
    var steps=sec.querySelectorAll('.steps-list .step');var CTL={};
    function compact(){Object.keys(SWAPS).forEach(function(n){var st=steps[n-1],f=media.querySelector('.swap-'+n);if(!st||!f)return;
      st.classList.remove('is-compact');var b=st.querySelector('.step-body');var hidden=b&&getComputedStyle(b).display==='none';
      if(hidden||f.getBoundingClientRect().width<300)st.classList.add('is-compact')})}
    setTimeout(compact,50);addEventListener('resize',function(){clearTimeout(compact.t);compact.t=setTimeout(compact,150)});
    Object.keys(SWAPS).forEach(function(n){
      var s=SWAPS[n],im=document.createElement('img');
      im.className='swap-face swap-'+n+' is-'+s.mode;im.alt='';im.decoding='async';im.src=s.src;
      if(s.pos)im.style.objectPosition=s.pos;
      media.appendChild(im);
      function on(){var st=steps[n-1];st&&st.classList.add('is-alt');im.classList.add('is-on');var v=media.children[n-1];if(s.mode==='cover'&&v&&v.tagName==='VIDEO'){var p=v.play();p&&p.catch&&p.catch(function(){})}}
      function off(){var st=steps[n-1];st&&st.classList.remove('is-alt');im.classList.remove('is-on')}
      CTL[n]={on:on,off:off};
      im.addEventListener('mouseenter',function(){if(hover.matches){user();on()}});
      im.addEventListener('mouseleave',function(){if(hover.matches){off();idle()}});
      im.addEventListener('touchstart',function(){user();on()},{passive:true});
      im.addEventListener('touchend',function(){setTimeout(off,250);idle()},{passive:true});
      im.addEventListener('touchcancel',off,{passive:true});
      im.addEventListener('contextmenu',function(e){e.preventDefault()});
    });
    /* auto cycle */
    var keys=Object.keys(SWAPS),idx=0,timer=null,resume=null,inView=false,busy=false,HOLD=3200,GAP=900,WAIT=5000;
    var reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
    function stop(){clearTimeout(timer);timer=null;keys.forEach(function(k){CTL[k].off()})}
    function step(){if(busy||!inView||document.hidden)return;var k=keys[idx%keys.length];idx++;
      CTL[k].on();timer=setTimeout(function(){CTL[k].off();timer=setTimeout(step,GAP)},HOLD)}
    function start(){if(reduce||timer||busy||!inView)return;timer=setTimeout(step,GAP)}
    function user(){busy=true;clearTimeout(resume);clearTimeout(timer);timer=null;keys.forEach(function(k){CTL[k].off()})}
    function idle(){clearTimeout(resume);resume=setTimeout(function(){busy=false;start()},WAIT)}
    if('IntersectionObserver' in window){new IntersectionObserver(function(es){es.forEach(function(e){inView=e.isIntersecting;if(inView)start();else stop()})},{threshold:.5}).observe(media.querySelector('.swap-1'))}
    document.addEventListener('visibilitychange',function(){if(document.hidden)stop();else start()});
  });
})();
