/* private-v1: send the private forms in the background and show a thank-you in place of the form. */
(function(){
  [].forEach.call(document.querySelectorAll('form[data-pv]'),function(f){
    f.addEventListener('submit',function(e){
      e.preventDefault();if(f.classList.contains('is-sending'))return;
      var hp=f.querySelector('[name="company-website"]');if(hp&&hp.value)return;
      var d={};new FormData(f).forEach(function(v,k){if(k!=='company-website')d[k]=v});
      if(!d.open_to_offers&&f.querySelector('[name="open_to_offers"]'))d.open_to_offers='No';
      if(d.name)d.subject=d.subject+' — '+d.name;
      if(d.form==='Client List signup'){fetch('/api/client-list',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(d)}).then(function(r){return r.json()}).then(function(r){if(!r.ok){d.shopify_note='Not saved to Shopify automatically ('+(r.error||'error')+'). Add by hand.'}}).catch(function(){}).then(send);}else send();
      function send(){
      f.classList.add('is-sending');var old=f.querySelector('.form-error');if(old)old.remove();
      fetch('https://api.web3forms.com/submit',{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify(d)})
      .then(function(r){return r.json()}).then(function(r){if(!r.success)throw 0;
        var car=d.form==='Car submission';
        var box=document.createElement('div');box.className='form-done pv-done';
        box.innerHTML=car?'<h2 class="h3">Thank you.</h2><p class="body">We have your car’s details and will be in touch personally. Nothing is shared until we’ve spoken.</p>'
                         :'<h2 class="h3">You’re on the list.</h2><p class="body">Thank you. We’ll be in touch when there’s something worth sharing.</p>';
        f.replaceWith(box);box.scrollIntoView({behavior:'smooth',block:'center'});
      }).catch(function(){f.classList.remove('is-sending');f.querySelector('.form-foot').insertAdjacentHTML('beforeend','<p class="form-error">Something went wrong. Please try again, or email <a href="mailto:contact@carrara.design">contact@carrara.design</a>.</p>')});
      }
    });
  });
})();
