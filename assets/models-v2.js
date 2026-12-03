/* models-v1: scale picker, gallery and inquiry form for official scale model pages */
(function(){
  var M={
    '1-64':{label:'1/64 Minichamps',price:'$59',alt:'1/64 Minichamps scale model of the Porsche 935/19 Jägermeister #71',
      hl:['Minichamps 64 series','Porsche 935/19 (2020) in the Jägermeister #71 livery','Small enough for a desk or shelf'],
      specs:[['Scale','1/64'],['Maker','Minichamps'],['Series','Minichamps 64']]},
    '1-43':{label:'1/43 Porsche Dealer Edition',price:'$199',alt:'1/43 Porsche Dealer Edition scale model of the 935/19 Jägermeister #71 on its display base',
      hl:['Official Porsche Dealer Edition, sold through Porsche','Numbered, limited to 1,500 pieces','Diecast, 90% metal and 10% plastic','Mounted on a 935 display base','Comes in Porsche gift packaging'],
      specs:[['Scale','1/43'],['Edition','Porsche Dealer Edition, limited to 1,500'],['Size','110 × 68 × 65 mm'],['Part number','WAP0209530MJMS']]},
    '1-18':{label:'1/18 Minichamps',price:'$249',alt:'1/18 Minichamps scale model of the Porsche 935/19 Jägermeister #71',
      hl:['Minichamps diecast','Sealed body, no opening parts','A classic size for a display shelf'],
      specs:[['Scale','1/18'],['Maker','Minichamps'],['Build','Diecast, no opening parts'],['Item number','155067571']]},
    '1-8':{label:'1/8 Minichamps Resin',price:'$4,500',alt:'1/8 Minichamps resin scale model of the Porsche 935/19 Jägermeister #71',
      hl:['Minichamps resin model at 1/8 scale','A large centrepiece for an office or garage','Very limited availability, confirmed before you order'],
      specs:[['Scale','1/8'],['Maker','Minichamps'],['Build','Resin'],['Shipping weight','About 12 lb'],['Item number','800651004']]}
  };
  var root=document.querySelector('.mdl');if(!root)return;
  var $=function(s){return root.querySelector(s)};
  var sel=$('[data-scale]'),img=$('[data-model-img]'),th=$('[data-model-thumb]'),track=$('[data-track]');
  var thumbs=[].slice.call(root.querySelectorAll('.pp-thumb'));
  var esc=function(t){var d=document.createElement('div');d.textContent=t;return d.innerHTML};
  Object.keys(M).forEach(function(k){var i=new Image();i.src='/img/models/935-jager-'+k+'-800.jpg'});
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
  sel.addEventListener('change',function(){set(sel.value,true)});
  var q=(location.search.match(/scale=([0-9-]+)/)||[])[1];set(M[q]?q:'1-18',false);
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
