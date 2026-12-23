// Final sale is a term of a custom order. Opening it must never commit a
// preview, replace a comparison draft or submit the quote form.
const commitment=(()=>{
  const sheet=find('#commitment');
  const link=(context='current')=>{
    const name={a:'Pair A',b:'Pair B',mto:'Made to Order',artisanal:'Artisanal'}[context];
    return '<button type="button" class="sale-link" data-terms="'+context+'" aria-haspopup="dialog" aria-controls="commitment" aria-label="Final sale'+(name?' for '+name:'')+' — returns, fit and faults">Final Sale</button>';
  };
  function timing(kind,context='current'){
    if(kind==='rtw')return serviceTerms.rtw;
    return serviceTerms[kind].split(' · ')[0]+' · '+link(context);
  }
  function fit(s){
    const code=s.last.toUpperCase();
    const first=advice.state.experience==='new';
    const notes=[];
    if(advice.known(s))notes.push('Your saved fit for '+code+' is '+advice.sizeText(s)+'. You can change it when you review the design.');
    else if(s.last!==(s.origin?.last||stock.last)){
      notes.push('You’ve moved from '+(s.origin?.last||stock.last).toUpperCase()+' to '+code+'. Let’s check the size and width on your new last.');
    }
    if(['y03','y10','n2'].includes(s.last))notes.push(fitNotes[s.last]);
    if(first)notes.push('For your first order, we can check whether a free fitting shoe is available.');
    else if(advice.state.fit.length){
      const area={instep:'instep clearance',forefoot:'room across the forefoot',heel:'heel hold',low:'instep volume',narrow:'heel cup width',toe:'toe room'};
      const focus=advice.state.fit.map(key=>area[key]).filter(Boolean);
      notes.push('We can review '+new Intl.ListFormat('en').format(focus)+' on the '+code+' last.');
    }
    if(!notes.length)notes.push('New to the '+code+' last? Tell us which shoes fit you well. We’ll help you choose a size and width.');
    find('#commission-fit').textContent=notes.join(' ');
  }
  function open(button,s=pair){
    const key=button?.dataset.terms;
    const kind=['mto','artisanal'].includes(key)?key:line(s)==='rtw'?'mto':line(s);
    const side=key==='a'?'Pair A':key==='b'?'Pair B':'SoHo';
    const art=kind==='artisanal';
    const material=topLayer(s);
    const detail=art?(s.waist?value('waist',s):'Choice of waist'):
      linerRequest(s)?value('sock',s):s.lining?value('lining',s)+' lining':s.plate?'Triumph toe plate':
      s.sole!==stock.sole?value('sole',s):s.heel!==stock.heel?value('heel',s):
      s.edge!==housePair(s.upper).edge?value('edge',s):value('sole',s);
    find('#commission-kind').textContent=side+'  /  '+services[kind];
    const context=line(s)===kind?'':'Starting pair · ';
    find('#commission-build').textContent=context+[material.title,s.last.toUpperCase(),detail].join(' · ');
    find('#commission-why').textContent=art?
      'For your Artisanal pair, we shape the waist by hand and finish the sole to the design you approve.':
      'With Made to Order (MTO), you choose the leather, shape and finish. We craft your SoHo to the specifications you approve.';
    const variation=find('#commission-variation');
    variation.textContent=({museum:'The pattern of light and dark tones in museum calf varies from one hide to the next.',patina:'We apply the patina by hand, so the colour varies from pair to pair. Ask us for a colour reference.'})[material.family]||'';
    variation.hidden=!variation.textContent;
    find('#commission-fit-title').textContent=variation.hidden?'Your Fit':'Your Fit and Finish';
    fit(s);
    const spec=rows(s);
    if(kind!==line(s)){
      const waist=spec.find(row=>row[0]===parts.waist[0]);
      waist[1]=art?'To be chosen':'Standard waist';
    }
    const mail=['Hello Yearn,','I’m considering this '+services[kind]+' SoHo. Please review the specifications with me and explain your aftercare for custom orders.',advice.sizeText(s),...spec.map(row=>row.join(' — '))];
    find('#commission-mail').href=advice.mail('My '+services[kind]+' SoHo',mail.join('\n'));
    find('#commission-check').onclick=()=>advice.open('fit',()=>fit(s),{pair:s,kind,spec},find("#commission-check"));
    find('#commission-back').textContent=!button?'Explore the SoHo':studioSheet.current()?'Done':button.closest('#delivery')?'Back to Delivery & Returns':'Continue Designing';
    // The fit guide may repaint the checkout bar while this dialog is open.
    const parent=button?.parentElement;
    sheet.addEventListener("sheetleave",()=>{
      if(!button)find('#route').focus({preventScroll:true});
      else if(!button.isConnected)parent?.querySelector('.sale-link')?.focus({preventScroll:true});
    },{once:true});
    studioSheet.open(sheet,button);
  }
  return {link,timing,open};
})();
