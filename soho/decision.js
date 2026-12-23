// Compare stated requirements. Never infer a preference from the most recent edit.
const decision=(()=>{
  const rubber=s=>['topy','vibram'].includes(s.sole);
  const ready=s=>line(s)==='rtw';
  const standardFinish=s=>!s.waist;
  const simple=s=>topLayer(s).family==='plain';
  const pairName=i=>'Pair '+(i===0?'A':'B');
  const difference=(a,b)=>Object.keys(stock).filter(k=>a[k]!==b[k]);
  const labels={upper:'leather',last:'last',edge:'edge colour',heel:'heel finish',lining:'lining colour',sock:'sock liner length',sole:'outsole',waist:'waist',plate:'toe plate',trees:'shoe trees'};
  function premium(s){
    const standard={...s,waist:''}, amount=price(s)-price(standard);
    const included=charges(s).filter(([,v])=>!v).map(([k])=>k);
    return 'Artisanal adds $'+amount+' over this design with a standard waist.'+
      (included.length?' The $300 premium includes the '+included.join(' and ')+'.':'')+
      ' We hand-welt both pairs. Artisanal adds a sculpted waist and finer outsole stitching at '+workshop.artisanSPI+' SPI. Allow about six months. Our standard lead time is '+terms(standard).split(' · ')[0]+'.';
  }
  function implications([a,b]){
    const notes=[];
    if([a,b].some(patinaRequest))notes.push('We’ll confirm the patina and its price in your quote.');
    if(ready(a)!==ready(b)){
      const r=ready(a)?'A':'B',other=r==='A'?'B':'A';
      notes.push('Pair '+r+' allows a return within 14 days on unworn pairs with authorisation. Pair '+other+' is final sale.'+(price(a)===price(b)&&!linerRequest(a)&&!linerRequest(b)&&![a,b].some(patinaRequest)?' The starting price is the same.':''));
    }
    if(!!a.waist!==!!b.waist)notes.push(premium(a.waist?a:b));
    else if(a.waist!==b.waist)notes.push('Fiddleback adds a central ridge. Round gives a continuous curve. Both carry the same finishing premium.');
    if(a.last!==b.last)notes.push('The last can change how the boot fits. '+[a,b].map(s=>s.last.toUpperCase()+' · '+fitNotes[s.last]).join(' '));
    if(a.sole!==b.sole){
      const surface={topy:'rubber over the leather forepart',vibram:'full rubber coverage',leather:'an exposed leather sole',jr:'exposed oak-bark tanned leather'};
      notes.push('Pair A has '+surface[a.sole]+'. Pair B has '+surface[b.sole]+'.');
    }
    if(a.upper!==b.upper){
      const care={suede:'Brush suede dry to lift the nap.',plain:'Smooth calf takes a polish.',grain:'A soft brush reaches the grain.',museum:'Neutral care helps preserve the tonal variation in museum calf.',patina:'Use a soft, dry cloth to preserve the layers of colour in a hand patina.'};
      const materials=[...new Set([a,b].map(s=>topLayer(s).family))];
      notes.push(materials.length===1?'Both uppers share a leather family. Compare their colour and markings in the leather view. '+care[materials[0]]:materials.map(f=>care[f]).join(' '));
    }
    if(a.heel!==b.heel)notes.push('Taper changes the outside profile. Heel hold depends on fit inside the boot.');
    if(a.edge!==b.edge)notes.push('A lighter edge draws a line around the sole. A darker one blends with a dark upper.');
    if(a.sock!==b.sock)notes.push('A half liner ends at the arch. A full liner covers the insole to the toe. We’ll confirm availability and price for the full liner.');
    if(a.lining!==b.lining)notes.push('The colour inside changes. Both retain the vegetable-tanned lining and sock liner.');
    if(a.plate!==b.plate)notes.push('A toe plate protects the tip of the sole. We recommend one when that’s where your soles wear first.');
    if(a.trees!==b.trees)notes.push('Lasted shoe trees add $100. A well-fitting pair you own may be enough.');
    return notes;
  }
  // Decide only from differences between these drafts. Shared limitations belong below the decision.
  function guidance(pairs){
    const [a,b]=pairs,{wear,priority}=advice.state,keys=difference(a,b);
    const only=keys.length===1?keys[0]:'';
    const shared=[];
    if(wear==='wet'&&!pairs.some(rubber))shared.push('For wet streets, both pairs leave leather underfoot.');
    if(priority==='returns'&&!pairs.some(ready))shared.push('Both custom pairs are final sale. Choose House Spec for a 14-day return window.');
    if(priority==='finish'&&pairs.every(standardFinish))shared.push('Neither includes the sculpted waist you wanted.');
    if(priority==='time'&&line(a)===line(b))shared.push('Both have the same lead time. Give us a date and destination and we can check arrival.');
    const result=(title,reason,winner)=>({title,reason,winner,shared});
    if(pairs.some(advice.concern)){
      const risks=[...new Set(pairs.flatMap(s=>advice.caution(s).split(/(?<=\.) /)).filter(Boolean))];
      return result('Let’s check the fit',risks.join(' '));
    }
    if(!keys.length)return result('The same design','Try a different leather or sole on one pair to see the difference.');
    const details={
      lining:'Only the lining colour changes. Both use vegetable-tanned leather inside.',
      heel:'Only the heel profile changes. The fit inside stays the same.',
      waist:'Only the shape under the arch changes. Both pairs are hand-welted.',
      edge:'Only the colour along the sole changes.',
      plate:'The toe plate helps if the tip of your sole wears first.',
      trees:'The boots are identical. Choose the trees if you need a pair that fits this last.'
    };
    const focus=only?(details[only]||'Only the '+labels[only]+' changes.'):'';
    if(!wear&&!priority)return result('What matters to you?',(focus?focus+' ':'')+'Choose a priority for a recommendation, or compare the differences below.');
    function pick(test,reason){
      if(test(a)===test(b))return;
      const i=test(a)?0:1,delta=price(pairs[i])-price(pairs[1-i]);
      const total=pairs.some(patinaRequest)?'We’ll quote the patina separately.':pairs.some(linerRequest)?'The full liner needs a separate quote.':delta?'It starts $'+Math.abs(delta)+(delta<0?' lower.':' higher.'):'Both start at the same price.';
      return result('We’d choose '+pairName(i),[focus,reason,total].filter(Boolean).join(' '),i);
    }
    if(priority==='collection'){
      const added=[];
      if(a.upper!==b.upper)added.push('Compare '+value('upper',a)+' with '+value('upper',b)+'. Would you reach for them with different clothes?');
      if(a.sole!==b.sole)added.push('The change underfoot could give you a second use for this pattern.');
      if(a.last!==b.last)added.push('A new last changes both the outline and the fit. Check the fit first.');
      if(!added.length)added.push('You keep the same leather, last and sole. Would the finishing alone make you reach for the second pair?');
      return result('What would it add?',added.join(' ')+' Sometimes the pleasure of a different finish is reason enough.');
    }
    let choice;
    if(priority==='returns'){
      if(wear==='wet'&&rubber(a)!==rubber(b)&&ready(a)!==ready(b)){
        return result('Grip or return flexibility?',pairName(ready(a)?0:1)+' keeps the 14-day return window. '+pairName(rubber(a)?0:1)+' adds rubber underfoot and is final sale. We can help you settle on a size before we make the custom pair.');
      }
      choice=pick(ready,'Only this pair keeps the 14-day return window you value.');
    }
    if(priority==='time'){
      choice=pick(standardFinish,'You prefer a shorter wait. A shaped waist takes about six months.');
      if(!choice&&ready(a)!==ready(b))shared.push('Our lead time for both pairs is 25–30 days. For Made to Order, allow 4–6 weeks for delivery.');
    }
    if(priority==='care')choice=pick(simple,'For easy care, you can wipe smooth calf clean and polish it.');
    if(priority==='finish')choice=pick(s=>!!s.waist,'You value sculpted finishing. This pair has a shaped waist. Allow about six months.');
    if(choice)return choice;
    if(wear==='wet'&&keys.includes('sole')){
      choice=pick(rubber,'For wet streets, this gives you rubber underfoot. The upper still needs protection.')||
        pick(s=>s.sole==='vibram','Full rubber extends the coverage beyond the forefoot.');
    }
    if(wear==='smart')choice=pick(s=>simple(s)&&s.edge==='black','For tailoring, smooth calf and a black edge keep the line quiet.');
    if(wear==='daily'&&a.last===b.last&&a.sole===b.sole&&a.upper===b.upper){
      choice=pick(standardFinish,'For everyday wear, keep the same upper, last and sole without waiting for a sculpted waist.')||
        pick(ready,'The upper, last and sole are the same. This pair keeps the option of a return.');
    }
    return choice||result(only?'A question of '+labels[only]:'Your choice of details',focus||'The details below may help you decide which you’d wear more often.');
  }
  function summary(pairs){
    const {title,reason,winner,shared}=guidance(pairs);
    const notes=implications(pairs);
    const fitCheck=pairs.some(advice.concern);
    const fitRequest=fitCheck?advice.mail('Compare fit',['Hello Yearn,','Could you advise on the fit and compatibility of these two SoHo designs?',...pairs.map((s,i)=>[pairName(i),value('last',s),advice.sizeText(s),value('upper',s)].join(' · '))].join('\n')):'';
    const actions=find('#duo-decision');
    actions.innerHTML=(fitCheck?'<a href="'+fitRequest+'" class="preferred ask-both">Ask About Fit</a>':'')+
      pairs.map((s,i)=>'<button data-pick-pair="'+i+'" class="'+(i===winner?'preferred':'')+'">Use '+pairName(i)+'</button>').join('');
    return '<section class="verdict"><h3>'+title+'</h3><p>'+reason+'</p>'+
      (shared.length?'<p class="shared-note"><strong>For both pairs</strong> '+shared.join(' ')+'</p>':'')+
      (fitCheck?'<p>Ask About Fit opens a draft with both lasts and sizes. Your private notes stay here.</p>':'')+
      '<button data-priorities>'+((advice.state.wear||advice.state.priority||advice.state.fit.length)?'Edit Priorities':'Help Me Choose')+'</button></section>'+
      (notes.length?'<details class="meaning" open><summary>What Changes in Use</summary>'+notes.map(n=>'<p>'+n+'</p>').join('')+'</details>':'');
  }
  function service(s){
    const custom=line(s)!=='rtw';
    const descriptions={
      rtw:'Choose your size to check availability.',
      mto:'We confirm your design and price by email.',
      artisanal:'Hand-shaped waist · '+workshop.artisanSPI+' SPI outsole'
    };
    find('#service-note').textContent=descriptions[line(s)];
    find('#compare [data-service=artisanal] small').textContent='Start with '+value('upper',s)+' on '+s.last.toUpperCase()+'. For $300, we shape the waist by hand and stitch the outsole at '+workshop.artisanSPI+' SPI. The price includes your choice of Topy, full Vibram rubber with a round waist, or a toe plate on leather.';
    find('#compare [data-service=rtw] small').textContent='Choose your size and width in '+value('upper',readyPair())+'.'+(custom?' Returning to the house build replaces custom details.':'');
    find('#compare [data-service=mto] small').textContent=s.waist?'Keep your design and return to a standard waist.':'Choose the leather, lining, last and sole. We’ll quote your design by email.';
  }
  return {summary,service,guidance,implications,premium};
})();
