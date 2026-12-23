// Advice is optional and local to this visit. A choice here never edits the boot.
const advice=(()=>{
  const modal=find('#advice'), state={experience:'',wear:'',priority:'',fit:[]};
  const questions={
    wear:['How will you wear them?', {daily:'Every day',smart:'With tailoring',wet:'On wet streets'}],
    priority:['What comes first?', {returns:'Return flexibility',care:'Simple care',finish:'Sculpted finishing',time:'A shorter wait',collection:'Something new for my collection'}],
    experience:['Have you worn Yearn before?',{yes:'Yes',new:'This is my first pair'}],
    fit:['Any fit concerns?', {instep:'High instep',low:'Low instep',forefoot:'Forefoot pressure',heel:'Heel slipping',narrow:'Narrow heel',toe:'Toe pressure'}]
  };
  let fitOnly=false, comparing=false, after=null;
  const pressed=(group,v)=>group==='fit'?state.fit.includes(v):state[group]===v;
  const concern=s=>state.fit.length>0||state.experience==='new'||['y03','y10','n2'].includes(s.last);
  function caution(s){
    const notes=[];
    if(['y10','y03','n2'].includes(s.last))notes.push(fitNotes[s.last]);
    if(state.fit.includes('instep'))notes.push('With a high instep, the opening matters as much as the length.'+(s.last==='y07'?' Y07 sits lower over the instep than Y02. We’d start with Y02 for more room.':' Tell us where your usual boots feel tight as you pull them on.'));
    if(state.fit.includes('forefoot'))notes.push('We’ll look at the width across the ball of your foot. A round toe can still feel snug there.');
    if(state.fit.includes('heel'))notes.push('For heel slip, we look at how the last holds your foot. Tapering the heel changes only the outside profile.');
    if(state.experience==='new')notes.push('For your first order, we can check whether you qualify for a free fitting shoe. You can also try a House Spec pair indoors.');
    if(state.fit.includes('low'))notes.push('With a low instep, we’ll check how closely the boot holds the top of your foot.');
    if(state.fit.includes('narrow'))notes.push('We’ll check that the heel cup holds your heel securely.');
    if(state.fit.includes('toe'))notes.push('We’ll compare toe shape and forefoot room before recommending a size.');
    if(fittingBook.count)notes.push('We can compare your '+(fittingBook.count===1?'reference pair':'reference pairs')+' with the '+s.last.toUpperCase()+' last.');
    return notes.join(' ');
  }
  const fitSummary=s=>{
    find('#fit-warning').textContent=caution(s)||'The outlines below show how the toes differ. Tell us how your favourite pair fits and we can help with heel hold and instep room.';
  };
  // Only an explicit, self-reported fit belongs in the fast path.
  const fits=new Map(), fitKey='soho.lustre.fit.';
  function remembered(s){
    if(['y03','y10','n2'].includes(s.last))return;
    if(fits.has(s.last))return fits.get(s.last);
    try{
      const item=JSON.parse(localStorage.getItem(fitKey+s.last));
      if(item && ['E','F'].includes(item.width) && /^(?:[5-9]|1[01])(?:\.5)?$|^12$/.test(item.size))return item;
    }catch{}
  }
  function known(s){
    const pref=remembered(s);
    const selected=pair.last===s.last?{size,width}:sessionSizes.get(s.last)||pref;
    return !!pref && !concern(s) && pref.size===selected.size && pref.width===selected.width;
  }
  function remember(s,yes){
    const pref=yes && size && !concern(s)?{size,width}:null;
    fits.set(s.last,pref);
    try {
      if(pref)localStorage.setItem(fitKey+s.last,JSON.stringify(pref));
      else localStorage.removeItem(fitKey+s.last);
      return true;
    } catch{return false}
  }
  function fitPrompt(s,review=false){
    if(review&&!concern(s)){
      const code=s.last.toUpperCase();
      return '<div class="fit-prompt fit-choice"><label><input type="checkbox" id="remember-size" '+(known(s)?'checked ':'')+(size?'':'disabled')+'>Remember my '+code+' size on this device</label>'+
        '<small role="status">'+(known(s)?'Using your saved fit.':size?'Save a size you already wear on this last.':'Choose a size to remember it.')+'</small>'+
        '<div '+(known(s)?'hidden':'')+'><strong>New to '+code+'?</strong> <button type="button" class="plain text-link" data-advice="fit">Check My Fit →</button></div></div>';
    }
    if(review&&concern(s))return '<div class="fit-prompt priority"><strong>Let’s check the fit first</strong><p>'+caution(s)+'</p><button type="button" class="button" data-advice="fit">Check My Fit <span>→</span></button></div>';
    return '<div class="fit-prompt">'+(concern(s)?'<strong>Check the fit first</strong><p>'+caution(s)+'</p>':'')+
    '<button type="button" class="plain text-link" data-advice="fit">Check My Fit <span class="diagonal-arrow" aria-hidden="true"></span></button></div>';
  }
  const mail=(title,body)=>'mailto:info@yearnshoemaker.com?subject='+encodeURIComponent('SoHo · '+title)+'&body='+encodeURIComponent(body);
  function fitBrief(){
    return [
      state.experience==='new'?'My first Yearn pair':state.experience==='yes'?'I have worn Yearn before.':'',
      state.fit.length?'Fit concerns — '+state.fit.map(k=>questions.fit[1][k]).join(', '):'',
      fittingBook.brief()
    ].filter(Boolean).join('\n');
  }
  function sizeText(s) {
    const fit=s.last===pair.last?{size,width,widthChosen}:sessionSizes.get(s.last)||remembered(s);
    const widthText=s.last==='y03'?'F only':fit?.widthChosen||fit?.size?fit.width:'width undecided';
    return (fit?.size?'UK '+fit.size:'Size undecided')+' · '+widthText;
  }
  let subject=null;
  function draft(){
    const s=subject?.pair||pair;
    return mail('Fit advice', ['Hello Yearn,','Which size and width would you recommend for this SoHo? Does my chosen last suit this boot?',state.experience==='new'&&'Am I eligible for a free fitting shoe? Please confirm shipping costs, the return process and when production starts.',fitBrief(),sizeText(s),services[subject?.kind||line(s)],...(subject?.spec||rows(s)).map(r=>r.join(' — '))].filter(Boolean).join('\n'));
  }
  function recommendation(s) {
    const {priority,wear}=state;
    let title='Where we’d start', part='last', action='Explore Toe Shapes', text=[];
    if(wear==='daily')text.push('For everyday wear, we’d start with a house leather and a sole that suits your usual walk.');
    if(wear==='smart')text.push('Our Black Calf pair has a dark edge that gives a clean, continuous line under tailored trousers.');
    if(wear==='wet')text.push('For wet streets, we favour a full rubber sole. Topy covers just the forefoot. Both leave the upper exposed to rain.');
    if(wear==='smart'){part='upper';action='Explore Leathers';title='Consider Black Calf'}
    if(wear==='wet'){part='sole';action='Compare Sole Options';title='Look underfoot first'}
    if(priority==='care'){
      text.push('We recommend smooth calf for easy care. A soft cloth lifts the dust and an occasional polish restores the shine.');
      if(wear!=='wet'){title='Consider smooth calf';part='upper';action='Explore Leathers'}
    }
    if(priority==='finish'){
      title='Compare the waist finishes';part='waist';action='Explore the Waist';
      text.push('We hand-welt every SoHo. Choose Artisanal for the sculpted waist and finer outsole stitching at '+workshop.artisanSPI+' SPI. Allow about six months.');
    }
    if(priority==='time'||priority==='returns'){
      title='Start with House Spec';action='Compare Services';part='services';
      text.push(priority==='time'?'Our lead time is 25–30 days for both House Spec and Made to Order. For Made to Order, allow 4–6 weeks for delivery.':'House Spec gives you 14 days to return an unworn pair with authorisation. Custom pairs are final sale.');
      if(wear==='wet')text.push('Adding rubber makes this a custom order. We can help with sizing first.');
    }
    if(priority==='returns'&&line(s)!=='rtw'){
      title='Keep the option to return';
      text=['Your '+services[line(s)]+' design is final sale. The '+value('upper',readyPair())+' house pair keeps the 14-day return window for unworn boots with authorisation.'+(wear==='wet'?' Its leather sole leaves the forefoot exposed. Adding rubber makes it a custom order.':'')];
    }else if(priority==='time'&&s.waist){
      title='A shorter lead time';
      text=['We allow about six months for Artisanal. With a standard waist, our estimated lead time is '+terms({...s,waist:''}).split(' · ')[0]+'. Share your deadline and we can check delivery.'];
    }else if(priority==='finish'&&s.waist){
      title='Your pair already has a shaped waist';
      text=[decision.premium(s)];
    }else if(wear==='wet'&&!priority&&['vibram','topy'].includes(s.sole)){
      title='Your sole already has rubber';
      text=[s.sole==='topy'?'Your Topy protector covers the forefoot. Choose Vibram if you need full coverage.':'Your Vibram sole gives full rubber coverage. The upper still needs protection from rain.'];
    }
    if(priority==='collection'){
      title='What would this pair add?';part='compare';action='Compare Pairs';
      text=['Put a familiar pair on the left. Change one thing on the right, such as the leather or sole. Would you wear it somewhere different, or simply enjoy it more? Either is a good reason.'];
    }
    if(!text.length)text.push('We’d start with a pair that fits you well. Its shape and the way it holds your foot give us a guide to the right last.');
    return {title,part,action,text:text.join(' ')};
  }
  function answer(){
    find('#forget').textContent=!comparing&&fittingBook.count?'Clear Notes & Pairs':fitOnly?'Clear Fit Notes':'Clear Answers';
    if(comparing){
      find('#fit-input').hidden=true;
      find('#answer').innerHTML='<button class="button" id="apply-priorities">See Comparison <span>→</span></button>';
      return;
    }
    const s=subject?.pair||pair;
    const r=fitOnly?null:recommendation(s), guard=fitOnly||concern(s)||!!fittingBook.count;
    const fitCopy=caution(s)||'Our shoemakers can help you choose a size and width for the '+s.last.toUpperCase()+' last.';
    const email='<a class="button" id="fit-mail" href="'+draft()+'">Draft a Fit Enquiry <span class="diagonal-arrow" aria-hidden="true"></span></a><small>Review your design, fit notes and any reference pairs in your email app before sending.</small>';
    find('#answer').innerHTML=(guard?'<h3>'+(concern(s)?'Check the fit first':'A fitting with Yearn')+'</h3><p>'+fitCopy+'</p>'+email:'')+
      (!fitOnly&&(!guard||state.wear||state.priority)?'<h3>'+r.title+'</h3><p>'+r.text+'</p><button class="'+(guard?'plain text-link':'button')+'" data-explore="'+r.part+'">'+r.action+' →</button>':'');
    find('#fit-input').hidden=false;
  }
  function fill(){
    find('#questions').innerHTML=Object.entries(questions).filter(([key])=>!fitOnly||['fit','experience'].includes(key)).map(([key,[q,opts]])=>
      '<fieldset><legend>'+q+'</legend>'+Object.entries(opts).map(([v,name])=>'<button type="button" data-group="'+key+'" data-pref="'+v+'" aria-pressed="'+pressed(key,v)+'">'+name+'</button>').join('')+'</fieldset>').join('');
    answer();
  }
  function open(kind='start',callback=null,design=null,trigger){
    subject=design;
    after=callback;
    fitOnly=kind==='fit';
    comparing=kind==='compare';
    find('#advice-back').textContent=studioSheet.current()?'Done':'Back to My Pair';
    find('#advice-title').innerHTML=fitOnly?'How does it <em>fit?</em>':'What matters <em>to you?</em>';
    find('#advice-intro').textContent=fitOnly?value('last',subject?.pair||pair)+' · '+sizeText(subject?.pair||pair):'Tell us what matters to you. We’ll suggest where to start and leave your design as it is.';
    fill();studioSheet.open(modal,trigger);
  }
  find('#questions').onclick=e=>{
    const btn=e.target.closest('[data-pref]');if(!btn)return;
    const {group:key,pref:v}=btn.dataset;
    if(key==='fit'){
      const opposite={instep:'low',low:'instep'}[v];
      if(opposite)state.fit=state.fit.filter(x=>x!==opposite);
    }
    if(key==='fit')state.fit=pressed(key,v)?state.fit.filter(k=>k!==v):[...state.fit,v];
    else state[key]=pressed(key,v)?'':v;
    modal.querySelectorAll('[data-group="'+key+'"]').forEach(b=>b.setAttribute('aria-pressed',String(pressed(key,b.dataset.pref))));
    answer();
  };
  find('#fit-input').addEventListener('bookchange',answer);
  find('#forget').onclick=()=>{
    if(!comparing){state.fit=[];state.experience='';fittingBook.clear()}
    if(!fitOnly)state.wear=state.priority='';
    fill();
  };
  find('#advice-back').onclick=()=>studioSheet.back();
  find('#answer').onclick=e=>{
    if(e.target.closest('#apply-priorities'))return studioSheet.back();
    const b=e.target.closest('[data-explore]'); if(!b)return;
    const k=b.dataset.explore;studioSheet.back();
    if(k==='compare')comparison();
    else if(k==='services')studioSheet.open(find('#compare'));
    else {edit(k);find('.showroom').scrollIntoView({block:'start'});}
  };
  modal.addEventListener('sheetleave',()=>{
    subject=null;
    fitSummary(pair);renderProposal();
    if(active)detail(active,pair);
    if(after)after();
    const prompt=panel.querySelector('.fit-prompt');
    if(studioSheet.contains(panel)&&prompt){
      prompt.outerHTML=fitPrompt(pair,true);
      panel.querySelector('#order')?.dispatchEvent(new Event('input'));
    }
    after=null;
  });

  const leatherNotes={
    suede:[['The nap','Run a brush over suede and the colour shifts as the fibres turn.'],['How we’d wear it','We like the soft surface against flannel or dark denim. Smooth calf is easier to wipe clean.']],
    plain:[['The shine','Smooth calf takes a polish beautifully. The curve of the toe catches the light first.'],['How we’d wear it','With tailoring, we pair black calf with a dark sole edge. For a softer finish, try suede.']],
    grain:[['The texture','Raised grain breaks up reflections across the vamp and helps small marks blend in.'],['How we’d wear it','We like the relief of grain against heavier cloth. For an even shine, choose smooth calf.']],
    museum:[['The hide','Clouds of light and dark run through museum calf. Their pattern is unique to each hide.'],['Choosing a shade','Choose museum calf for the variation. For a closer match to a particular shade, we recommend plain calf.']],
    patina:[['The colour','We build the colour by hand, working deeper tones into the toe. Each pair takes the dye a little differently.'],['Your finish','This illustration shows the direction of the colour. Tell us which tones you like and we can discuss the finish with you. Hand patina is a custom choice.']]
  };
  function detail(k,s){
    const notes=find('#detail-notes');
    notes.hidden=!k||k==='list';if(notes.hidden)return;
    const waist=s.waist==='fiddleback'?'A ridge runs down the centre of your fiddleback waist, catching the light along its crest.':s.waist==='round'?'Your round waist curves smoothly from side to side.':s.sole==='vibram'?'The full Vibram rubber sole takes a standard or round waist. For a fiddleback, choose leather, JR or Vibram Topy.':'A round waist curves smoothly from side to side. A fiddleback rises to a ridge down the centre.';
    const entries={
      upper:leatherNotes[topLayer(s).family],
      last:[['The shape','Stay with a last you know fits unless you want a different shape or need more room. The last sets the outline and the space above and across your foot.'],['Your fit','Tell us where you feel pressure in your current pair. We can use that as a guide to instep height, forefoot room and heel hold.']],
      lining:[['Inside your boot','We use vegetable-tanned leather for both the upper lining and the sock liner underfoot.'],['Underfoot','Keep the half liner to feel the leather insole under your forefoot. Ask for a full liner for one continuous surface from heel to toe.'],['Choosing a colour','A close match carries the colour of the upper inside. A contrast gives you a flash of colour as you slip the boot off. Both feel the same underfoot.']],
      sole:[['On dry days','Choose the standard leather sole for a clean profile. We suggest JR when you specifically want oak-bark tanned leather.'],['On wet streets','Vibram Topy protects the leather forepart with a fine rubber sheet. Choose the studded Vibram sole for full rubber coverage.']],
      edge:[['The outline','The edge runs along the sole and around the heel. A natural edge picks out the curve of the boot.'],['With tailoring','We like a dark edge with a dark upper. The eye follows the leather all the way to the ground.']],
      heel:[['The profile','A straight heel falls almost vertically. As we taper the heel, the base draws in and looks lighter.'],['The fit','The last determines how the boot holds your heel. The shape of the heel stack is a matter of style.'],['The back seam','A seamless heel refers to the leather above the heel stack. We can explore that detail with you separately.']],
      waist:[['Why choose the standard waist?', 'It keeps the same hand-welted construction. Choose Artisanal when the curve under the arch and the finer stitch are worth the extra wait to you.'],['Under the arch',waist],['The Artisanal finish','We sculpt the waist by hand and stitch the outsole at '+workshop.artisanSPI+' stitches per inch. We can refine the heel pitch with you. Allow about six months.'],['The standard finish','We hand-welt every SoHo. Our standard finish has a flatter waist and '+workshop.standardSPI+' stitches per inch on the outsole. Allow 25–30 days.']],
      extras:[['Toe protection','We recommend a flush brass plate when the tip of your leather sole wears first. You may hear it click on hard floors.'],['Between wears','Lasted trees follow the shape of the boot. Your own trees will serve you well when they fill the boot without stretching it.']]
    };
    const r=recommendation(s);
    const personal=r.part===k&&(state.wear||state.priority);
    notes.querySelector('div').innerHTML=entries[k].map(([heading,copy])=>'<p><strong>'+heading+'</strong>'+copy+'</p>').join('')+
      (k==='last'?fitPrompt(s):personal?'<p><strong>For your priorities</strong>'+r.text+'</p>':'');
  }
  return {known,remember,remembered,open,fitSummary,fitPrompt,concern,caution,detail,state,mail,sizeText,fitBrief};
})();
