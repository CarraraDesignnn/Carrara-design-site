/* live-v6: loader lasts 8s. live-v5: adds a short branded loading screen when the stream connects.
   live-v4: theme switch; loads the VDO.Ninja feed and shows a waiting state until the stream connects;
   tap = full screen (landscape on phones), desktop = pop-out window that fills the screen. */
(function(){
  var root=document.documentElement;
  var tb=document.getElementById('theme');
  if(tb)tb.addEventListener('click',function(){var l=!root.classList.contains('theme-light');root.classList.toggle('theme-light',l);try{localStorage.setItem('cd-theme',l?'light':'dark')}catch(e){}var m=document.querySelector('meta[name="theme-color"]');m&&m.setAttribute('content',l?'#f5f5f3':'#000000')});

  var stage=document.getElementById('stage');if(!stage)return;
  var feed=document.getElementById('feed'),tap=document.getElementById('tap'),close=document.getElementById('close');
  var solo=/[?&]full\b/.test(location.search);
  var touch=matchMedia('(hover:none) and (pointer:coarse)').matches;
  feed.src=feed.getAttribute('data-src');
  var loadT=null,isLive=false;

  function live(on){
    on=!!on;
    if(on&&!isLive){ // just connected: cover the first few seconds while the picture sharpens
      document.body.classList.add('is-loading');clearTimeout(loadT);
      loadT=setTimeout(function(){document.body.classList.remove('is-loading')},8000);
    }
    if(!on){clearTimeout(loadT);document.body.classList.remove('is-loading')}
    isLive=on;document.body.classList.toggle('is-live',on);
  }
  window.addEventListener('message',function(e){
    if(e.source!==feed.contentWindow)return;
    var d=e.data;if(!d||typeof d!=='object')return;
    if(d.action==='view-connection'){live(d.value===true||d.value==='true');return}
    if(d.stats&&typeof d.stats.total_inbound_connections==='number')live(d.stats.total_inbound_connections>0);
  });
  // ask for connection stats now and then, in case a connect message was missed
  setInterval(function(){try{feed.contentWindow.postMessage({getStats:true},'*')}catch(e){}},5000);

  function fsEl(){return document.fullscreenElement||document.webkitFullscreenElement}
  function goFull(){
    var r=stage.requestFullscreen||stage.webkitRequestFullscreen;
    if(r){try{var p=r.call(stage,{navigationUI:'hide'});var lock=function(){try{screen.orientation&&screen.orientation.lock&&screen.orientation.lock('landscape').catch(function(){})}catch(e){}};if(p&&p.then)p.then(lock,fallback);else lock();return}catch(e){}}
    fallback();
  }
  function fallback(){stage.classList.add('is-full');if(touch)stage.classList.add('rot');root.style.overflow='hidden';window.scrollTo(0,0)}
  function exitFull(){
    if(fsEl())(document.exitFullscreen||document.webkitExitFullscreen).call(document);
    try{screen.orientation&&screen.orientation.unlock&&screen.orientation.unlock()}catch(e){}
    stage.classList.remove('is-full','rot');root.style.overflow='';
    if(solo)window.close();
  }
  function popOut(){
    var w=screen.availWidth||1440,h=screen.availHeight||900;
    var win=window.open(location.pathname+'?full','cd-live','popup=yes,left=0,top=0,width='+w+',height='+h);
    if(!win)goFull();
  }
  if(solo){
    document.body.classList.add('lv-solo');stage.classList.add('is-full');
    tap.addEventListener('click',function(){var r=stage.requestFullscreen||stage.webkitRequestFullscreen;if(r)r.call(stage)});
    close.addEventListener('click',exitFull);return;
  }
  tap.addEventListener('click',function(){touch?goFull():popOut()});
  close.addEventListener('click',exitFull);
  document.addEventListener('keydown',function(e){if(e.key==='Escape'&&stage.classList.contains('is-full'))exitFull()});
})();
