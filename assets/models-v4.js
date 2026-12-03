/* models-v4: generic model page. Gallery, inquiry form, and (optional) a scale picker that swaps
   the model photos, price and details. Scale data comes from window.MODEL = {default, scales:{key:{...}}}. */
(function(){
  var root=document.querySelector('.mdl');if(!root)return;
  var $=function(s){return root.querySelector(s)};
  var track=$('[data-track]'),sel=$('[data-scale]');
  var esc=function(t){var d=document.createElement('div');d.textContent=t;return d.innerHTML};
  function thumbs(){return [].slice.call(root.querySelectorAll('.pp-thumb'))}
  function on(i){thumbs().forEach(function(b,j){b.classList.toggle('is-on',j===i)})}
  function go(i){track.scrollTo({left:i*track.clientWidth,behavior:'smooth'});on(i)}
  root.addEventListener('click',function(e){var b=e.target.closest('.pp-thumb');if(b&&root.contains(b))go(+b.getAttribute('data-i'))});
  var t;track.addEventListener('scroll',function(){clearTimeout(t);t=setTimeout(function(){on(Math.round(track.scrollLeft/Math.max(1,track.clientWidth)))},60)},{passive:true});
  var D=window.MODEL;
  if(sel&&D&&D.scales){
    var M=D.scales,tail=[].slice.call(track.querySelectorAll('[data-fixed]')),tailT=[].slice.call(root.querySelectorAll('.pp-thumb[data-fixed]'));
    Object.keys(M).forEach(function(k){M[k].imgs.forEach(function(u){var i=new Image();i.src=u.replace('.jpg','-800.jpg')})});
    var set=function(k,push){
      var m=M[k];if(!m)return;
      [].slice.call(track.querySelectorAll('[data-var]')).forEach(function(n){n.remove()});
      [].slice.call(root.querySelectorAll('.pp-thumb[data-var]')).forEach(function(n){n.remove()});
      var th=root.querySelector('.pp-thumbs');
      m.imgs.slice().reverse().forEach(function(u){
        var d=document.createElement('div');d.className='pp-slide';d.setAttribute('data-var','');
        d.innerHTML='<img src="'+u+'" srcset="'+u.replace('.jpg','-800.jpg')+' 800w, '+u+' 1600w" sizes="(max-width: 900px) 100vw, 55vw" alt="'+esc(m.alt)+'" decoding="async" draggable="false">';
        track.insertBefore(d,track.firstChild);
        var b=document.createElement('button');b.type='button';b.className='pp-thumb';b.setAttribute('data-var','');b.setAttribute('aria-label','Image');
        b.innerHTML='<img src="'+u.replace('.jpg','-800.jpg')+'" alt="">';th.insertBefore(b,th.firstChild);
      });
      thumbs().forEach(function(b,i){b.setAttribute('data-i',i);b.setAttribute('aria-label','Image '+(i+1))});
      $('[data-format]').textContent=m.label;$('[data-price]').textContent=m.price;
      $('[data-edition]')&&($('[data-edition]').textContent=m.edition||'In stock or sourced to order');
      $('[data-highlights]').innerHTML=m.hl.map(function(h){return '<li>'+esc(h)+'</li>'}).join('');
      $('[data-specs]').innerHTML=m.specs.concat([['Price',m.price+', confirmed with availability'],['Ordering','Inquire to order. From our studio stock, or sourced for you.']]).map(function(s){return '<div><dt>'+esc(s[0])+'</dt><dd>'+esc(s[1])+'</dd></div>'}).join('');
      $('[data-f-scale]').value=m.label;$('[data-f-price]').value=m.price;
      $('[data-subject]').value='Scale model inquiry — '+D.name+' '+m.label;
      if(sel.value!==k)sel.value=k;
      track.scrollLeft=0;on(0);
      if(push){try{history.replaceState(null,'','?scale='+k)}catch(e){}}
    };
    sel.addEventListener('change',function(){set(sel.value,true)});
    var q=(location.search.match(/scale=([0-9-]+)/)||[])[1];set(M[q]?q:D.default,false);
  }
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
