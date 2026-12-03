/* models-v3: works with or without a scale picker. Based on models-v1: scale picker, gallery and inquiry form for official scale model pages */
(function(){
  var root=document.querySelector('.mdl');if(!root)return;
  var $=function(s){return root.querySelector(s)};
  var sel=$('[data-scale]'),img=$('[data-model-img]'),th=$('[data-model-thumb]'),track=$('[data-track]');
  var M=window.MODEL_SCALES||{};
  var thumbs=[].slice.call(root.querySelectorAll('.pp-thumb'));
  var esc=function(t){var d=document.createElement('div');d.textContent=t;return d.innerHTML};
  if(sel)Object.keys(M).forEach(function(k){var i=new Image();i.src='/img/models/935-jager-'+k+'-800.jpg'});
  function go(i){track.scrollTo({left:i*track.clientWidth,behavior:'smooth'})}
  function on(i){thumbs.forEach(function(b,j){b.classList.toggle('is-on',j===i)})}
  thumbs.forEach(function(b,i){b.addEventListener('click',function(){go(i);on(i)})});
  var t;track.addEventListener('scroll',function(){clearTimeout(t);t=setTimeout(function(){on(Math.round(track.scrollLeft/Math.max(1,track.clientWidth)))},60)},{passive:true});
  function set(k,push){
    var m=M[k];if(!m)return;
    img.src='/img/models/935-jager-'+k+'.jpg';img.srcset='/img/models/935-jager-'+k+'-800.jpg 800w, /img/models/935-jager-'+k+'.jpg 1600w';img.alt=m.alt;
    th.src='/img/models/935-jager-'+k+'-800.jpg';
    $('[data-format]').textContent=m.label;$('[data-price]').textContent=m.price;
    $('[data-highlights]').innerHTML=m.hl.map(function(h){return '<li>'+esc(h)+'</li>'}).join('');
    $('[data-specs]').innerHTML=m.specs.concat([['Price',m.price+', confirmed with availability'],['Ordering','Inquire to order. From our studio stock, or sourced for you.']]).map(function(s){return '<div><dt>'+esc(s[0])+'</dt><dd>'+esc(s[1])+'</dd></div>'}).join('');
    $('[data-f-scale]').value=m.label;$('[data-f-price]').value=m.price;
    $('[data-subject]').value='Scale model inquiry — 935/19 Jägermeister '+m.label;
    if(sel.value!==k)sel.value=k;
    track.scrollLeft=0;on(0);
    if(push){try{history.replaceState(null,'','?scale='+k)}catch(e){}}
  }
  if(sel){sel.addEventListener('change',function(){set(sel.value,true)});
  var q=(location.search.match(/scale=([0-9-]+)/)||[])[1];set(M[q]?q:'1-18',false);}
  var btn=$('[data-inquire]'),form=$('[data-form]'),done=$('[data-done]');
  btn.addEventListener('click',function(){btn.style.display='none';form.classList.add('is-open');var n=form.querySelector('[name=name]');n&&n.focus()});
  form.addEventListener('submit',function(e){
    e.preventDefault();if(form.querySelector('[name=company-website]').value)return;
    var b=form.querySelector('[type=submit]');b.disabled=true;b.textContent='Sending…';
    var data={};new FormData(form).forEach(function(v,k){data[k]=v});
    fetch(form.action,{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify(data)})
      .then(function(r){return r.json()}).then(function(j){if(!j.success)throw 0;form.classList.remove('is-open');done.classList.add('is-on')})
      .catch(function(){b.disabled=false;b.textContent='Send inquiry';done.textContent='That didn’t go through. Please try again, or email contact@carrara.design.';done.classList.add('is-on')});
  });
})();
