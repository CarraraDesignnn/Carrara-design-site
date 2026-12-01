/* private-v6: access requests (multi-choice interests) and their thank-you. private-v5: warmer, personal thank-you messages using the first name. private-v4: car submissions that tick the Client List box say so in the subject. private-v2: send the private forms in the background and show a thank-you in place of the form. */
(function(){
  [].forEach.call(document.querySelectorAll('form[data-pv]'),function(f){
    f.addEventListener('submit',function(e){
      e.preventDefault();if(f.classList.contains('is-sending'))return;
      var hp=f.querySelector('[name="company-website"]');if(hp&&hp.value)return;
      var d={};new FormData(f).forEach(function(v,k){if(k==='company-website')return;d[k]=d[k]?d[k]+', '+v:v});
      if(d.name)d.subject=d.subject+' — '+d.name;if(d.join_client_list)d.subject+=' (also joining the Client List)';else if(d.form==='Car submission')d.join_client_list='No';
      f.classList.add('is-sending');var old=f.querySelector('.form-error');if(old)old.remove();
      fetch('https://api.web3forms.com/submit',{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify(d)})
      .then(function(r){return r.json()}).then(function(r){if(!r.success)throw 0;
        var car=d.form==='Car submission',req=d.form==='Access request';
        var first=(d.name||'').trim().split(/\s+/)[0];first=first?first.charAt(0).toUpperCase()+first.slice(1):'';
        function esc(t){return t.replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
        var hi=first?', '+esc(first):'';
        var box=document.createElement('div');box.className='pv-done';
        box.innerHTML=req?'<h2 class="h3">Thank you'+hi+'.</h2><p class="body">We have your request. Anthony or Tanner will review it and be in touch with you personally.</p>'
                         :car?'<h2 class="h3">Thank you'+hi+'.</h2><p class="body">We have your car’s details, and Anthony or Tanner will be in touch with you personally before anything is shared with the list.'+(d.join_client_list==='Yes'?' You’re on the Client List too.':'')+'</p>'
                         :'<h2 class="h3">Welcome to the list'+hi+'.</h2><p class="body">Thank you for joining. Anthony or Tanner will be in touch personally, and from here you’ll be the first to hear about off-market cars, track and driving experiences, and news from the studio.</p>';
        f.replaceWith(box);
      }).catch(function(){f.classList.remove('is-sending');f.querySelector('.pv-foot').insertAdjacentHTML('beforeend','<p class="form-error">Something went wrong. Please try again, or email <a href="mailto:contact@carrara.design">contact@carrara.design</a>.</p>')});
    });
  });
})();
