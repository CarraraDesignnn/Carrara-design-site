/* live-v2: loads the VDO.Ninja feed; tap = full screen (landscape on phones), desktop = pop-out window that fills the screen. */
(function(){
  var FEED=document.getElementById('feed').getAttribute('data-src');
  var stage=document.getElementById('stage'),feed=document.getElementById('feed'),tap=document.getElementById('tap'),close=document.getElementById('close');
  var solo=/[?&]full\b/.test(location.search);
  var touch=matchMedia('(hover:none) and (pointer:coarse)').matches;
  feed.src=FEED;
  if(!touch&&!solo)tap.querySelector('.lv-hint').textContent='Click to watch full screen';
  setTimeout(function(){stage.classList.add('calm')},4000);

  function fsEl(){return document.fullscreenElement||document.webkitFullscreenElement}
  function goFull(){
    var r=stage.requestFullscreen||stage.webkitRequestFullscreen;
    if(r){
      try{
        var p=r.call(stage,{navigationUI:'hide'});
        var lock=function(){try{screen.orientation&&screen.orientation.lock&&screen.orientation.lock('landscape').catch(function(){})}catch(e){}};
        if(p&&p.then)p.then(lock,fallback);else lock();
        return;
      }catch(e){}
    }
    fallback();
  }
  function fallback(){ // iPhone Safari can't make a page element full screen: fill the window and turn the picture sideways
    stage.classList.add('is-full');
    if(touch)stage.classList.add('rot');
    document.documentElement.style.overflow='hidden';
    window.scrollTo(0,0);
  }
  function exitFull(){
    if(fsEl()){(document.exitFullscreen||document.webkitExitFullscreen).call(document)}
    try{screen.orientation&&screen.orientation.unlock&&screen.orientation.unlock()}catch(e){}
    stage.classList.remove('is-full','rot');
    document.documentElement.style.overflow='';
    if(solo){window.close()}
  }
  function popOut(){
    var w=screen.availWidth||1440,h=screen.availHeight||900;
    var win=window.open(location.pathname+'?full','cd-live','popup=yes,left=0,top=0,width='+w+',height='+h);
    if(!win)goFull(); // pop-ups blocked: go full screen here instead
  }

  if(solo){
    document.body.classList.add('lv-solo');
    stage.classList.add('is-full');
    tap.style.display='block';tap.style.cursor='zoom-in';
    tap.querySelector('.lv-hint').textContent='Click for full screen';
    tap.addEventListener('click',function(){var r=stage.requestFullscreen||stage.webkitRequestFullscreen;if(r)r.call(stage)});
    close.addEventListener('click',exitFull);
    return;
  }

  tap.addEventListener('click',function(){touch?goFull():popOut()});
  close.addEventListener('click',exitFull);
  document.addEventListener('keydown',function(e){if(e.key==='Escape'&&stage.classList.contains('is-full'))exitFull()});
  ['fullscreenchange','webkitfullscreenchange'].forEach(function(ev){document.addEventListener(ev,function(){if(!fsEl()){try{screen.orientation.unlock()}catch(e){}}})});
})();
