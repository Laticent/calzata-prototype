// Keep guidance tied to the actual upper, outsole and accessories.
const concierge=(()=>{
  const careByFamily={
    suede:['The nap flattens at the flex points and may look lighter or darker as it moves.','Once dry, brush gently with a suede brush to lift the nap. Keep wax and smooth-leather cream off the suede.'],
    plain:['Expect folds across the vamp. A polished toe will usually keep more shine than the leather where your foot bends.','Wipe away grit with a soft cloth. Use a little compatible calf cream when the leather feels dry. Test on a hidden spot first.'],
    grain:['The raised grain catches light as the vamp creases. Dust collects in the recesses.','Brush gently into the grain. Use compatible cream sparingly so it does not build up in the texture.'],
    museum:['The mottling varies across the hide. Creases and polish change how the lighter areas catch the light.','Brush off dust. We favour a compatible neutral cream to preserve the lighter tones. Coloured polish can mask them.'],
    patina:['Hand-applied colour varies across each pair. The high points may lighten with wear.','Use a soft, dry cloth. We can advise on care for your particular finish before you use cleaners or coloured polish.']
  };
  function care(s){
    const o=topLayer(s),[wear,routine]=careByFamily[o.family];
    find('#construction-note').textContent=(s.sole==='vibram'?'Your Vibram sole differs from the leather sole shown here. ':'')+'We hand-welt our House Spec, Made to Order and Artisanal pairs.'+(s.waist?' On your Artisanal pair, we also sculpt the waist beneath the arch.':'');
    const request=['Hello Yearn,','I’m interested in the stitching on this pair. Could you tell me more about the seam around the elastic and the way you finish the welt?', 'Outsole stitching — '+workshop.spi(s),services[line(s)],leatherBook.label(o),value('sole',s),value('waist',s)];
    find('#ask-spi').href=advice.mail('Stitch density',request.join('\n'));
    find('#inspection').textContent=o.image?'Follow the stitching around the elastic panel. We carry the curve right down to the edge of the sole.':'Our photographs show the tobacco suede SoHo. Follow the curve from the heel to the sole edge. Your chosen leather and finish appear in the preview.';
    find('#inspect').textContent=s.upper==='tobacco'?'See the Suede Close-Up':o.image?'View '+o.title+' in the Gallery':'View the House Outsole';
    find('#wear-leather').textContent=o.title+' · '+value('sole',s);
    find('#ageing').textContent=wear;
    find('#routine').textContent=routine+' Let the boots air between wears. '+(s.trees?'Use your lasted trees to support the shape.':'Well-fitting shoe trees can help. Keep using yours if they fit without stretching the boot.');
    const rubber={topy:'The rubber forepart leaves leather exposed at the waist.',vibram:'A full rubber sole still leaves the upper exposed.'};
    find('#weather').textContent=(rubber[s.sole]||'Wet leather soles can be slippery and wear faster. Let the underside dry completely before wearing again.')+' Blot excess water, then dry at room temperature away from direct heat.'+(o.family==='suede'?' Brush the nap only once dry.':'');
    find('#repairs').textContent=(s.plate?'Have a loose plate checked before it catches. ':s.sole==='topy'?'Replace the rubber forepart before it wears through to leather. ':'Check the toe and heel for uneven wear. ')+'A cobbler can replace the top piece before wear reaches the heel stack. When the welt and upper are sound, a cobbler can usually replace the sole too.';
  }

  const itemisation=s=>charges(s).map(([k,v])=>[k,v?'$'+v:'Included']).concat(topLayer(s).request?[[value('upper',s)+' patina','On enquiry']]:[],linerRequest(s)?[[value('sock',s),'On enquiry']]:[]);
  const policy=s=>terms(s)+(line(s)==='rtw'?' on unworn pairs with our authorisation. Our shop shows current availability and price.':'. The 14-day return window excludes custom pairs. No returns or exchanges for a change of mind or size. We cover all return costs for confirmed faults. To report a fault or a difference from your order, keep the pair unworn and email info@yearnshoemaker.com within seven days of delivery.');
  const otherCosts='We can quote shipping to your address. Local taxes and import duties are yours to pay unless your quote includes them.';
  const asLines=list=>list.map(row=>row.join(' — ')).join('\n');
  const specs=s=>[...rows(s),['Construction','Hand-lasted and hand-welted'],['Outsole stitching',workshop.spi(s)],['Hardware',workshop.hardware(s)],...(s.waist?[['Heel pitch','By consultation']]:[]),['Upper lining, sock liner, heel counter and toe puff','Vegetable-tanned leather']];
  const questions=s=>[
    linerRequest(s)?'Can you make a full sock liner for this pair and confirm any extra cost?':'',
    s.waist?(s.sole==='vibram'?'Could we discuss the heel pitch and welt fudging?':'Could we discuss the heel pitch, welt fudging and channel finish?'):'',
    s.last==='y10'?'Can you make the SoHo on the Y10 loafer last?':'',
    !topLayer(s).tannery?'Please confirm the source of the upper leather.':'',
    topLayer(s).request?'Can you make this patina on the SoHo? Please confirm the shade, finish and price.':topLayer(s).palette?'Please confirm the hand finish and colour range.':'',
  ].filter(Boolean);
  const quoteQuestions=s=>[...questions(s),advice.known(s)?'I know my fit on this last. Please confirm the delivery estimate.':'Please check my size and width on '+s.last.toUpperCase()+' and confirm the delivery estimate.'].join(' ');
  // Shared summaries deliberately exclude private fit history and free-form notes.
  function record(s,bespoke=false,forEmail=false){
    const items=[asLines(specs(s))];
    if(bespoke)items.unshift('Bespoke consultation · Reference design only. Fittings, price, timing and terms by enquiry.');
    else {
      items.push(advice.sizeText(s),asLines(itemisation(s)),cost(s)+' USD · '+services[line(s)]);
      if(!forEmail)items.push(fitNotes[s.last],policy(s),otherCosts);
    }
    return items.join('\n');
  }
  function comparison(pairs){
    const diff=price(pairs[1])-price(pairs[0]);
    return ['Yearn Shoemaker · SoHo comparison',...pairs.map((s,i)=>'Pair '+(i?'B':'A')+'\n'+record(s)),
      pairs.some(patinaRequest)?'Patina availability and price on enquiry.':pairs.some(linerRequest)?'Full sock liner availability and price on enquiry.':diff?'Pair B starts $'+Math.abs(diff)+(diff>0?' above':' below')+' Pair A.':'Both start at the same price.',
      ...decision.implications(pairs)].join('\n\n');
  }
  function tools(kind){
    const label=kind[0].toUpperCase()+kind.slice(1);
    return '<div class="portable" data-kind="'+kind+'">'+(navigator.share?'<button type="button" data-export="share">Share '+label+' <span class="diagonal-arrow" aria-hidden="true"></span></button>':'')+
      '<button type="button" data-export="copy">Copy '+label+'</button><button type="button" data-export="save">Download Text ↓</button>'+
      '<small role="status"></small><textarea readonly hidden aria-label="Select and copy summary" rows="5"></textarea></div>';
  }
  async function deliver(btn,text){
    const group=btn.closest('.portable'),status=group.querySelector('small'),box=group.querySelector('textarea');
    status.textContent='';box.hidden=true;
    try{
      if(btn.dataset.export==='save'){
        const a=document.createElement('a');
        a.href=URL.createObjectURL(new Blob([text],{type:'text/plain;charset=utf-8'}));
        a.download='Yearn-SoHo-'+group.dataset.kind+'.txt';
        group.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),15000);
      }else if(btn.dataset.export==='share'){
        await navigator.share({title:'Yearn Shoemaker · SoHo',text});
      }else {
        await navigator.clipboard.writeText(text);
        status.textContent='Copied to clipboard.';
      }
    }catch(err){
      if(err.name==='AbortError')return;
      status.textContent='Select and copy the text below.';
      box.hidden=false;box.value=text;box.focus();box.select();
    }
  }

  const list=items=>'<dl class="build-spec">'+items.map(([k,v])=>'<div><dt>'+k+'</dt><dd>'+v+'</dd></div>').join('')+'</dl>';
  function sizing(s,rtw){
    const narrow=s.last==='y03';
    return '<div class="options"><label>UK size<select id="order-size" '+(rtw?'required':'')+'><option value="">'+(rtw?'Select size':'Undecided')+'</option>'+
      Array.from({length:15},(_,i)=>'<option>'+(5+i*.5)+'</option>').join('')+'</select></label><label>Width<select id="order-width">'+
      (narrow?'<option value="F">F only</option>':'<option value="E">E · Standard</option><option value="F">F · Wide</option>')+'</select></label></div>'+
      (['y03','n2','y10'].includes(s.last)?'':'<p>'+fitNotes[s.last]+'</p>')+advice.fitPrompt(s,true);
  }
  function changesForReview(s){
    const house=housePair(s.upper);
    const changes=fields.filter(k=>k!=='upper'&&s[k]!==house[k]).map(k=>value(k,s)+(k==='lining'?' lining':''));
    if(s.plate)changes.push('Triumph toe plate');
    if(s.trees)changes.push('Lasted shoe trees');
    return changes.length?'<p class="custom-list"><strong>Your choices</strong> · '+changes.join(' · ')+'</p>':'';
  }
  function review(s,bespoke){
    const fromReview=bespoke && studioSheet.current()===panel ? panel.querySelector('[data-act="bespoke"]') : undefined;
    const kind=bespoke?'bespoke':line(s),rtw=kind==='rtw',art=kind==='artisanal';
    const heading={rtw:'House Spec',mto:'Review Your Design',artisanal:'Review Your Commission',bespoke:'Bespoke Consultation'}[kind];
    const description=bespoke?'We’ll start with this pair and discuss the fit and pattern you have in mind. We’ll go through fittings, timing, terms and price with you.':
      rtw?value('last',s)+' · '+value('edge',s):[s.last==='y05'?value('last',s):'',s.sole==='leather'?value('sole',s):'',art&&s.heel==='straight'?value('heel',s):''].filter(Boolean).join(' · ');
    const question=bespoke?'What would you like to change?':art?'Anything for the workshop?':'Any preferences or deadlines?';
    const action=bespoke?'Discuss Bespoke':art?'Discuss This Commission':'Request a Quote';
    const rate=bespoke?'':(linerRequest(s)?'<p>We’ll confirm availability and price for the full sock liner in your quote.</p>':'')+'<div class="bill"><strong>'+cost(s)+' USD</strong><span>'+services[kind]+'</span></div>'+
       '<p>'+(rtw?policy(s):commitment.timing(kind)+'. We make this pair to your specifications. The 14-day House Spec return window excludes custom pairs.')+'</p>' +(art?'<p class="cost-context">'+decision.premium(s)+'</p>':'')+'<details><summary>Price Breakdown</summary>'+list(itemisation(s))+'<p>'+otherCosts+'</p></details>';
    const delivery='<button type="button" class="text-link workshop-link" data-request="delivery">Check Arrival &amp; Duty Coverage</button>';
    const personal='<label for="aim">What do you need?</label><select id="aim"><option>Personal fit</option><option>New pattern</option><option>Personal fit and new pattern</option></select>';
    const notes='<label for="brief">'+question+' <small>Optional</small></label><textarea id="brief" maxlength="650" rows="2" placeholder="'+
      (bespoke?'Room across the forefoot and a closer fit at the heel…':art?'A subtle taper at the heel…':'I’d like to wear these in September…')+'"></textarea>';
    const check=rtw?'<p id="stock-note" role="status"></p><button class="button" type="submit">Check Availability <span class="diagonal-arrow" aria-hidden="true"></span></button>':
      '<a id="email" class="button"><span id="quote-action">'+action+'</span> <span class="diagonal-arrow" aria-hidden="true"></span></a><p class="fine-print">Opens a draft with your '+(bespoke?'reference pair':'design')+' and any message above. You decide whether to send it.</p>';
    modal(heading,'<form id="order"><strong>'+leatherBook.label(topLayer(s))+'</strong><p>'+description+'</p>'+(!bespoke&&!rtw?changesForReview(s):'')+rate+
      (bespoke?personal:sizing(s,rtw))+
      '<details><summary>'+(bespoke?'Reference Pair':'Full Specification')+'</summary>'+list(specs(s))+'</details>'+
      (rtw?'':(!bespoke?'<p class="confirm">We’ll review the fit and delivery with you'+(!topLayer(s).tannery?' and check the leather source':'')+(topLayer(s).palette?' and finish':'')+'.</p>':'')+notes)+
      (rtw?'':'<label id="quote-fit-consent" hidden><input type="checkbox" id="quote-fit"> Include my fitting notes and reference pairs in this email</label>')+
      check+(bespoke?'':delivery)+tools(bespoke?'reference':'pair')+'<div class="row"><button type="button" class="text-link dismiss">Back to '+(fromReview?'Review':'My Pair')+'</button>'+
      (bespoke?'':'<button type="button" class="text-link" data-act="bespoke">Discuss a Personal Fit</button>')+'</div></form>',fromReview);
    const form=find('#order');
    const selected=()=>catalogue[s.upper]?.ids[size+'-'+width];
    const summary=(forEmail=false)=>['Yearn Shoemaker · SoHo',bespoke?find('#aim').value:'',record(s,bespoke,forEmail)].filter(Boolean).join('\n');
    if(!bespoke){
      find('#order-size').value=size;
      find('#order-width').value=s.last==='y03'?'F':width;
    }
    function sync(e){
      if(e?.target.id==='order-size'||e?.target.id==='order-width'){
        size=find('#order-size').value;
        if(e.target.id==='order-width')widthChosen=true;
        if(s.last!=='y03')width=find('#order-width').value;
        renderSpecifications();
        const prompt=form.querySelector('.fit-prompt');
        if(prompt)prompt.outerHTML=advice.fitPrompt(s,true);
      }
      if(e?.target.id==='remember-size'){
        const ok=advice.remember(s,e.target.checked);
        const box=e.target.closest('.fit-choice');
        box.querySelector('small').textContent=e.target.checked?(ok?'Saved for '+s.last.toUpperCase()+'.':'Remembered for this visit.'):'Size removed from saved fits.';
        box.querySelector('div').hidden=advice.known(s);
      }
      if(rtw){
        const missing=size&&!selected();
        find('#stock-note').textContent=missing?'We don’t list this size and width together. Choose another combination or contact us about your size.':
          'Choose your size and width to see availability and price in our shop.'+(s.trees?' Select shoe trees again there.':'');
        form.querySelector('[type=submit]').disabled=!!missing;
      }else{
        const fitInfo=advice.fitBrief();
        find('#quote-fit-consent').hidden=!fitInfo;
        if(!fitInfo)find('#quote-fit').checked=false;
        const request=bespoke?'Could we discuss this reference design, the fitting process, timing and cost?':
          art?'Could you review this commission and confirm the finish, combination and quote?':'Could you confirm this combination and send a quote?';
        find('#quote-action').textContent=bespoke||advice.known(s)?action:'Request Fit Check & Quote';
        find('#email').href=advice.mail(services[kind],['Hello Yearn,',request,!bespoke&&quoteQuestions(s),'Please confirm the delivered price and whether DDP is available.',find('#brief').value.trim(),find('#quote-fit').checked&&fitInfo,summary(true)].filter(Boolean).join('\n\n'));
      }
    }
    form.oninput=e=>{if(e.target.tagName!=='SELECT')sync(e);};
    form.onchange=e=>{if(e.target.tagName==='SELECT')sync(e);};
    form.onclick=e=>{
      const b=e.target.closest('[data-export]');
      if(b)deliver(b,summary());
    };
    sync();
    form.onsubmit=e=>{
      e.preventDefault();
      if(rtw&&selected())location.assign('https://www.yearnshoemaker.com/products/'+catalogue[s.upper].handle+'?variant='+selected());
    };
  }
  return {care,review,tools,deliver,comparison};
})();
