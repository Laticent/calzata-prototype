const pairStudy=window.sohoComparison;
// The service is derived from the pair. Returning every detail to the house
// specification also restores house terms.
const leathers = leatherBook.all;
const notes = [
  'The soft nap catches the light over the instep.',
  'Deep brown suede pairs well with flannel trousers or dark denim.',
  'Smooth black calf gives the seam around the elastic a quiet shine.',
  'Clouds of chestnut and dark brown vary from pair to pair.',
];
const services = {rtw:"House Spec",mto:"Made to Order",artisanal:"Artisanal",bespoke:"Bespoke"};
const stock = {upper:"tobacco",lining:"",sock:workshop.liners[0].value,last:"y05",sole:"leather",edge:"natural",heel:"straight",waist:"",plate:false,trees:false};
const parts = {
  upper:["Leather",leathers,"Choose a house leather or explore the tanneries and patina service."],
  last:["Toe Shape",lasts,"The last shapes the boot around your foot. Y05 is the soft square in the photographs."],
  lining:["Lining",linings,"The lining wraps the foot. The matching sock liner rests on the structural insole, shown in tan."],
  sole:["Sole",soles,"Vibram Topy protects the leather under the forefoot. The full rubber sole has round studs at the toe and heel."],
  edge:["Sole Edge",edges,"A pale edge frames the boot. A dark edge draws less attention to the sole."],
  heel:["Heel",heels,"Look at the back of the heel. Straight drops vertically. A taper draws the base inward."],
  waist:["Waist",waists,"Choose how the leather curves under the arch. We shape both by hand for Artisanal."],
  extras:["Protection & Care",[],"A brass plate protects the tip of a leather sole. Shoe trees help the upper keep its shape."]
};
// Lining colour and coverage share one cutaway and remain independent specifications.
const specsByPart={...parts,sock:["Sock Liner",workshop.liners]};
const get = (part,s) => specsByPart[part][1].find(opt=>opt.value===s[part]);
const value = (part,s) => get(part,s)?.title ?? (part==="waist" ? "Standard waist" : "House lining");
const fields = Object.keys(parts).filter(key=>key!=="extras").flatMap(k=>k==="lining"?[k,"sock"]:[k]);
const linerRequest=s=>!!get("sock",s).request;
const patinaRequest=s=>!!topLayer(s).request;
const linerLabel=s=>value("sock",s)+(linerRequest(s)?" · On enquiry":"");
function linerChoices(s,compare=false){
  const options=workshop.liners.map(o=>{
    const attrs=compare?'data-choice="sock" data-val':'data-key="sock" data-value';
    const note=o.request?'On enquiry':o.value===stock.sock?'Standard':'Made to Order';
    return '<button '+attrs+'="'+o.value+'" aria-pressed="'+(s.sock===o.value)+'"><strong>'+o.title+'</strong><small>'+o.coverage+' · '+note+'</small></button>';
  }).join("");
  return '<div class="liner-choice" role="group" aria-label="Sock liner length">'+options+'</div>'+
    '<p class="liner-note">'+(linerRequest(s)?'We’ll confirm availability and price with your quote.':'The half liner leaves the leather insole exposed under your forefoot.')+'</p>'+
    '<strong class="lining-colour">Lining Colour</strong>';
}
const changes = s=>fields.filter(k=>s[k]!==stock[k]);
function housePair(upper) {
  return catalogue[upper] ? {...stock,upper,edge:catalogue[upper].edge} : {...stock};
}
function readyPair(){
  const original=previews.find(s=>line(s)==="rtw") || (pair.origin);
  const upper=catalogue[pair.upper] ? pair.upper : original?.upper;
  return {...housePair(upper),trees:pair.trees};
}
function line(s){
  if(s.waist) return "artisanal";
  const standard=housePair(s.upper);
  return s.plate || fields.some(k=>s[k]!==standard[k]) ? "mto" : "rtw";
}
function charges(s){
  const items=[['SoHo',669]];
  if(s.waist)items.push(['Artisanal Finishing',300]);
  const upgrade={topy:25,vibram:35}[s.sole];
  if(upgrade)items.push([value('sole',s),s.waist?0:upgrade]);
  if(s.plate)items.push(['Triumph toe plate',s.waist?0:35]);
  if(s.trees)items.push(['Lasted shoe trees',100]);
  return items;
}
const price = s=>charges(s).reduce((sum,[,amount])=>sum+amount,0);
const cost = s=>(line(s)==="rtw"?"":"From ")+"$"+price(s);
const serviceTerms = {rtw:"25–30 days · 14-day returns",mto:"25–30 days · Final sale",artisanal:"About 6 months · Final sale"};
const terms = s=>serviceTerms[line(s)];
const topLayer = s=>get('upper',s);
const canPlate=workshop.canPlate;
const same = (a,b)=>Object.keys(stock).every(k=>a[k]===b[k]);
const all = selector=>[...document.querySelectorAll(selector)];
let pair={...stock}, active="", undoStack=[], photoIndex=0, size="", width="E";
const panel=find('#panel'), compare=find('#compare'), photos=find('#photos');
let saved=[], local=true;
const shelf=new URLSearchParams(location.search).has("compare") ? "soho.lustre.study" : "soho.lustre.pairs";
try {
  saved=JSON.parse(localStorage.getItem(shelf)||'[]').filter(item=>item && workshop.canBuild(item) && fields.every(k=>get(k,item) || item[k]===stock[k]));
} catch { local=false; }
function storePairs() {
  try {localStorage.setItem(shelf,JSON.stringify(saved));} catch {local=false;}
  render();
}
// Every move to a higher service keeps its own reversible starting point.
// A return from Artisanal can therefore restore an unfinished MTO preview.
const levels = {rtw:0, mto:1, artisanal:2};
let previews=[];
const snapshot=()=>({pair,previews});
const pending=()=>previews.at(-1);
function update(next) {
  if(!workshop.canBuild(next)||same(pair,next)) return;
  undoStack.push(snapshot());
  const from=levels[line(pair)], to=levels[line(next)];
  if(to>from) previews=[...previews,pair];
  else if(to<from) previews=previews.filter(base=>levels[line(base)]<to);
  pair=pairStudy.trace(pair,next);
  render();
}
function resolvePreview(keep) {
  if(!pending()) return;
  if(keep) {
    // A single decision covers all the changes made while exploring.
    previews=[];
  } else {
    undoStack.push(snapshot());
    pair=pending();
    previews=previews.slice(0,-1);
  }
  render();
  const focus=pending()?'[data-act=keep]':active?'.finish':'[data-act=review]';
  find(focus).focus({preventScroll:true});
}
function undo(){
  const previous=undoStack.pop();
  if(!previous)return;
  // Within a kept service, undoing a colour should never ask for consent again.
  const alreadyKept=!pending() && line(previous.pair)===line(pair);
  pair=previous.pair;
  previews=alreadyKept?[]:previous.previews;
  render();
}
function trigger(base,s) {
  if(s.waist) return value("waist",s);
  const names={
    upper:value("upper",s)+(topLayer(s).palette?" patina":""),last:value("last",s).split(" · ")[0]+" toe shape",
    lining:value("lining",s)+" lining",sock:value("sock",s),sole:value("sole",s),edge:value("edge",s),
    heel:value("heel",s),plate:"Triumph toe plate"
  };
  const standard=housePair(s.upper);
  if(!catalogue[s.upper])standard.edge="black";
  const changed=Object.keys(names).filter(k=>s[k]!==standard[k] && s[k]!==base[k]);
  return changed.length===1 ? names[changed[0]] : "Custom details";
}
function renderProposal(){
  const base=pending();
  decision.service(pair);
  find("#proposal").hidden=!base;
  find(".checkout").classList.toggle("previewing",!!base);
  const showExplore=!!active&&!base;
  find('.checkout').classList.toggle('fit-first',advice.concern(pair));
  find('#exploring').hidden=!showExplore;
  find('.checkout').classList.toggle('browsing',showExplore);
  // Browsing an option never changes the displayed price or return rights.
  if(showExplore){
    find('#explore-name').textContent=services[line(pair)];
    find('#edit-price').textContent=cost(pair)+' USD';
    find('#explore-terms').innerHTML=line(pair)==='rtw'?'Made in 25–30 days · 14-day returns':commitment.timing(line(pair))+(linerRequest(pair)?' · Liner on enquiry':'');
  }
  if(!base){
    if(advice.concern(pair))find('#service-note').textContent='We can help with size and width.';
    return;
  }
  const diff=price(pair)-price(base);
  find("#proposal-title").textContent=trigger(base,pair);
  find("#proposal-delta").textContent=diff ? (diff>0?"+":"−")+"$"+Math.abs(diff)+" est." : linerRequest(pair)||patinaRequest(pair)||patinaRequest(base)?"On enquiry":"Same price";
  find("#proposal-service").textContent=services[line(pair)];
  find("#proposal-price").textContent=cost(pair)+" USD";
  const lead=terms(pair).split(" · ")[0];
  find("#proposal-terms").innerHTML=lead+' · '+commitment.link()+(line(previews[0])==='rtw'?' replaces 14-day returns':'');
  if(patinaRequest(pair)&&diff)find('#proposal-terms').append(' · Patina on enquiry');
  if(linerRequest(pair)&&diff)find('#proposal-terms').append(' · Liner on enquiry');
  const risk=advice.concern(pair);
  find('#proposal').classList.toggle('fit-first',risk);
  if(risk || (!advice.known(pair) && (active==="last" || pair.last!==base.last)))find('#proposal-terms').insertAdjacentHTML('beforeend','<span class="fit-early"><button data-advice="fit" class="plain text-link">'+(risk?'Check '+pair.last.toUpperCase()+' Fit':'New to '+pair.last.toUpperCase()+'? Check My Fit')+'</button></span>');
  find('[data-act=restore]').textContent="Revert";
  find('[data-act=restore]').title="Revert to "+services[line(base)]+" · "+cost(base);
  find('[data-act=restore]').setAttribute("aria-label","Revert to "+services[line(base)]);
}
function nextPair(k,v,base=pair) {
  const s={...base,[k]:v};
  if(k==="sole"&&!canPlate(s))s.plate=false;
  if(!workshop.canBuild(s))return base;
  if(k==="upper" && base.edge===(catalogue[base.upper]?.edge||"black"))
    s.edge=catalogue[v]?.edge || "black";
  return s;
}
function profile(s,id) {
  return pairStudy.profile(s,id);
}
let accessoryFocus="";
function evidenceFor(s){
  if(topLayer(s).palette)return 'Simulated Patina';
  if(!topLayer(s).image)return 'Simulated Texture';
  return line(s)==="rtw"?'Edited Photo':'Design Preview';
}
// Give the image one qualification, even when both light and leather are simulated.
function describeSource(simulating=document.querySelector('#lighting').classList.contains('simulating')){
  const kind=find('.object').classList.contains('technical')?'Illustration':evidenceFor(pair), status=find('#light-status');
  const combined=simulating && (kind==='Simulated Texture'||kind==='Simulated Patina');
  find('#source-kind').textContent=combined?'Simulated':kind;
  status.hidden=!simulating;
  status.textContent=combined?(kind==='Simulated Texture'?'Texture and light':'Patina and light'):'Simulated light';
  const label=combined?'Simulated '+status.textContent.toLowerCase():kind+(simulating?' · Simulated light':'');
  find('#evidence').setAttribute('aria-label',label+' · How we show this pair');
}
function showPair(){
  const s=pair;
  const view=active==="extras"?pairStudy.accessoryView([s],accessoryFocus):active;
  const outsole=[value("sole",s),s.waist&&value("waist",s),s.plate&&"Triumph plate"].filter(Boolean).join(" · ");
  const label={sole:outsole,waist:outsole,interior:"Lasted shoe tree",
    last:value("last",s),heel:value("heel",s),edge:value("edge",s),lining:s.lining?value("lining",s)+" lining":"Natural lining example"};
  const host=find('#pair');
  if(label[view])preview.show(host,s,id=>{
    const art=pairStudy.picture(s,id,view);
    return view==='last'?art.replace('<svg ','<svg class="toe" '):art;
  },view);
  else preview.show(host,s,id=>profile(s,id));
  // Product views carry one source caption. The actual option is named in the sheet.
  find('#study-label').textContent=label[view]||'';
  find('#points').hidden=active!=='list';
  find('.object').classList.toggle('technical',!!label[view]);
  describeSource();
  if(active){
    find('#light-clock').hidden=true;
    find('#lighting').setAttribute('aria-expanded','false');
  }
  find('#points').classList.toggle("tinted",!!topLayer(s).palette);
  find('#points').classList.toggle("polished",s.upper!=="tobacco" && !topLayer(s).palette);
}
const fitNotes={
  y05:"Y05 fits true to size. We recommend your usual UK size.",
  y03:"We make the narrow Y03 in F only. We recommend going up half a size.",
  y02:"A long almond outline with a snug fit across the foot.",
  y07:"A lower instep with a little more room across the ball of the foot than Y02.",
  y10:"We designed Y10 for loafers. We’ll need to check whether we can use it for your SoHo.",
  n2:"N2 has a fuller round toe. We can compare its fit with a pair you wear often."
};
let widthChosen=false;
function renderSpecifications(){
  const s=pair,upper=topLayer(s),last=get("last",s);
  const [code,shape]=last.title.split(" · ");
  const narrow=s.last==="y03";
  const selectedWidth=narrow?"F":width;
  const fitWidth=narrow?"F only":size||widthChosen?(selectedWidth==="E"?"E · Standard":"F · Wide"):"E · Standard / F · Wide";
  const veg="Vegetable-tanned leather";
  const lining=s.lining?value("lining",s)+" · "+veg:veg;
  const leather=upper.palette?upper.colour+" patina":upper.title;
  const article=upper.palette?"Patina Calf":upper.article;
  const explain=find("#translate").getAttribute("aria-expanded")==="true";
  document.title="SoHo · "+leather+" · Yearn Shoemaker";
  find("#spec-context").textContent=(pending()?"Preview":"Your pair")+" · "+services[line(s)];
  const specs=[
    ["Upper",leather,upper.request?"Colour study on enquiry. We’ll confirm the finish and price.":upper.palette?"We build up the colour by hand. Each pair varies slightly.":"The outer leather of the boot."],
    ["Tannery",upper.tannery||"On enquiry","The workshop that prepared the leather."],
    ["Leather article",article,"The leather’s name or reference code."],
    ["Last",last.title,"The form that gives the boot its shape."],
    ["UK size",size||"Not selected",fitNotes[s.last]],
    [narrow||size||widthChosen?"Width":"Widths",fitWidth,narrow?"We make this last in F width only.":"E is the standard width. F gives you more room."],
    ["Upper lining",lining,"The leather against the sides and top of your foot."],
    ["Sock liner",(s.sock==="full"?"Full length":"Half length")+" · "+lining+(linerRequest(s)?" · On enquiry":""),s.sock==="full"?"The sock liner covers the structural insole from heel to toe.":"The sock liner ends at the arch. Your forefoot rests on the leather insole."],
    ["Construction","Hand-lasted and hand-welted","We shape the upper over the last, then sew the welt to the upper and insole."],
    ["Outsole stitching (SPI)",workshop.spi(s),"We count the hand stitches joining the outsole to the welt. The upper has its own seams."],
    ["Outsole",value("sole",s)+(s.sole==="vibram"?"":" · Closed channel"),get("sole",s).description+(s.sole==="vibram"?".":" with hand stitching concealed beneath a leather flap.")],
    ["Sole edge",value("edge",s),"The colour of the visible edge around the sole."],
    ["Heel finish",value("heel",s),get("heel",s).description+"."],
    ...(s.waist?[["Heel pitch","By consultation","We can refine the angle of the heel with you while keeping your chosen profile."]]:[]),
    ["Waist",value("waist",s),s.waist?get("waist",s).description+".":"The narrow part of the sole beneath the arch."],
    ["Toe plate",s.plate?"Triumph brass plate":"None","A metal insert helps protect the tip of a leather sole from wear."],
    ["Shoe trees",s.trees?"Lasted shoe trees":"None","Shoe trees help maintain the shape of the boots between wears."],
    ["Heel counter",veg+" · Included","A firm layer supports the back of the heel."],
    ["Toe puff",veg+" · Included","An internal layer helps the toe keep its shape."],
    ["Hardware",workshop.hardware(s),"The SoHo pulls on without buckles or eyelets. A Triumph toe plate adds brass at the sole."],
    ["Closures","Elastic gussets · Tuck-in pull tab","Stretch panels let you step in without laces."]
  ];
  const first=['Upper','Tannery','Leather article','Construction','Outsole','Hardware','Heel counter','Toe puff','Outsole stitching (SPI)'];
  const rank=title=>first.includes(title)?first.indexOf(title):first.length;
  specs.sort(([a],[b])=>rank(a)-rank(b));
  find("#pair-specs").replaceChildren(...specs.map(([title,detail,note])=>{
    const row=document.createElement("div"),dt=document.createElement("dt"),dd=document.createElement("dd");
    dt.textContent=title;
    dd.textContent=detail;
    if(title==="Outsole stitching (SPI)"){
      const link=document.createElement('a');
      link.href='#stitch-guide';
      link.textContent='How to Read SPI ↓';
      link.addEventListener('click',()=>{find('#stitch-guide').open=true});
      dd.append(document.createElement('br'),link);
    }
    if(explain){
      const p=document.createElement("p");
      p.textContent=note;
      dd.append(p);
    }
    row.append(dt,dd);
    return row;
  }));
  find("#fit-title").textContent="Meet the "+code+" last.";
  find("#fit-code").textContent=code;
  find("#fit-shape").textContent=shape;
  find("#fit-size").textContent=fitNotes[s.last];
  find("#fit-widths").textContent=narrow?"F only":"E or F";
  find("#fit-width-guide").textContent=narrow?"The Y03 is only available in F width.":"E is standard width. F gives you the wider fit.";
  lastView.sync(s);
  advice.fitSummary(s);
  concierge.care(s);
  workshop.sync(s);
}
find("#translate").onclick=({currentTarget:button})=>{
  const explain=button.getAttribute("aria-expanded")!=="true";
  button.setAttribute("aria-expanded",String(explain));
  button.textContent=explain?"Show Specifications Only":"Explain the Details";
  renderSpecifications();
};
const sessionSizes=new Map();
let sizingLast;
function render(){
  if(sizingLast!==pair.last){
    if(sizingLast)sessionSizes.set(sizingLast,{size,width,widthChosen});
    const pref=sessionSizes.get(pair.last)||advice.remembered(pair);
    size=pref?.size||'';
    width=pair.last==='y03'?'F':pref?.width||'E';
    widthChosen=pref?.widthChosen??!!pref;
    sizingLast=pair.last;
  }
  showPair();
  renderSpecifications();
  const index=leathers.indexOf(topLayer(pair));
  const material=topLayer(pair);
  find('#colour').textContent=material.colour;
  find('#leather-article').textContent=material.palette?"Patina Calf":leatherBook.articleName(material);
  find('#source-label').textContent=material.palette?"Service":"Tannery";
  find('#tannery').textContent=material.request?'On enquiry':material.palette?material.article:material.tannery||"On enquiry";
  find('#story').textContent=material.story||notes[index]||({suede:"A soft nap catches the light as the boot moves.",grain:"The raised grain gives the leather depth.",museum:"Light and dark tones vary across each hide.",plain:"A smooth, fine surface with a soft sheen."}[material.family]);
  for(const el of all('.colour > *'))el.title=el.textContent;
  find('#route').textContent=services[line(pair)];
  find('#route').setAttribute("aria-label",services[line(pair)]+" · Compare services");
  find('#timing').innerHTML=line(pair)==='rtw'?'Made in 25–30 days · 14-day returns':commitment.timing(line(pair))+(linerRequest(pair)?' · Liner on enquiry':'');
  renderProposal();

  find('#cost').innerHTML=(line(pair)!=='rtw'?'<small>From </small>':'')+'$'+price(pair)+' <small>USD</small>';
  find('[data-act=review]').innerHTML=({rtw:'Select Size',mto:'Review Design',artisanal:'Review Commission'}[line(pair)])+' <span>→</span>';
  find('[data-act=undo]').hidden=find('[data-act=undo]').disabled=!undoStack.length;
  find('[data-act=comparePair]').classList.toggle('has-alternative',!!pending()||saved.some(s=>!same(s,pair))||!!pair.origin);
  find('[data-act=save]').textContent=saved.some(s=>same(s,pair))?'Saved ✓':'Save Pair';
  find('#n').textContent=saved.length||"";
  find('.title').hidden=find('.swatch-panel').hidden=!!active;
  find('.editor').hidden=!active;
  find('#soho').dataset.editing=active||'';
  const tools=find('.tools');
  const host=find(active?'.edit-scroll':'.scene');
  if(tools.parentElement!==host)host.append(tools);
  if(active) renderEditor();
  const baseline=pending();
  find('#comparison-cost').hidden=!baseline;
  if(baseline) find('#comparison-cost').innerHTML="Your "+services[line(baseline)].toLowerCase()+" pair · "+cost(baseline)+" · "+commitment.timing(line(baseline),"baseline")+". Previewing "+services[line(pair)].toLowerCase()+" · "+cost(pair)+" · "+commitment.timing(line(pair))+".";
  pairStudy.decorate();
  if(!active)paintLeathers("main");
  window.sohoLight?.describe();
}
function paintLeathers(id){
  const el=find(id==="main"?"#palette":"#choices");
  const html=leatherBook.shelf(pair,id);
  if(id==='main'&&el.firstElementChild){
    // Preserve the actual swatches, including focus and decoded pixels.
    const next=document.createElement('template');
    next.innerHTML=html;
    const shelf=el.firstElementChild;
    const replacement=next.content.firstElementChild;
    const buttons=shelf.querySelectorAll('.house-stock button');
    replacement.querySelectorAll('.house-stock button').forEach((b,i)=>{
      for(const name of ['aria-pressed','aria-label','title'])buttons[i].setAttribute(name,b.getAttribute(name));
    });
    const trigger=shelf.querySelector('.hide-trigger');
    const fresh=replacement.querySelector('.hide-trigger');
    trigger.setAttribute('aria-expanded',fresh.getAttribute('aria-expanded'));
    trigger.querySelector('small').textContent=fresh.querySelector('small').textContent;
    while(shelf.children.length>1)shelf.lastElementChild.remove();
    shelf.append(...Array.from(replacement.children).slice(1));
  }else el.innerHTML=html;
  if(id==='main'){
    const m=topLayer(pair);
    const sample=el.querySelector('.sample-space');
    if(catalogue[m.value]){
      sample.classList.remove('has-sample');
    }else{
      // Once the chip has faded away, start with a clean slot. A fast
      // reversal during the fade can still reuse the current image.
      if(!sample.classList.contains('has-sample') && sample.firstChild &&
         getComputedStyle(sample).opacity==='0')preview.reset(sample);
      preview.swap(sample,m.value,()=>leatherBook.sample(m),'sample');
      sample.classList.add('has-sample');
    }
  }
  leatherBook.bind(el,id,()=>paintLeathers(id));
}
function changeCost(next) {
  const delta=price(next)-price(pair);
  const serviceChanged=line(next)!==line(pair);
  const fee=delta?(delta>0?"+":"−")+"$"+Math.abs(delta):serviceChanged?"Same price":"";
  if(pair.plate&&!next.plate&&next.sole!==pair.sole)return [serviceChanged?services[line(next)]:"",fee||"Same price","Removes toe plate"].filter(Boolean).join(" · ");
  return serviceChanged ? services[line(next)] + (fee?" · "+fee:"") : fee;
}
function item(k,v,title,art,caption=""){
  const chosen=typeof v==='boolean'?pair[k]:pair[k]===v, next=nextPair(k,v);
  return '<button data-key="'+k+'" data-value="'+v+'" aria-pressed="'+chosen+'">'+
    '<span class="tile">'+art+'</span><strong>'+title+'</strong><small>'+
    (typeof v==="boolean"?changeCost(next):chosen?"Selected":changeCost(next))+'</small>'+(caption?'<small>'+caption+'</small>':'')+'</button>';
}
// Bring one visible construction choice to the buyer’s attention. The fuller
// guide stays in How to Choose. These notes describe the current pair only.
function makerNote(s){
  const hide=topLayer(s);
  if(s.waist==='fiddleback')return 'Open Waist to see the ridge we shape by hand down the centre of the sole.';
  if(s.waist==='round')return 'We round the waist by hand where the sole draws in towards the heel.';
  if(s.heel==='tapered')return 'Follow the back of the heel. We cut it in towards the ground for a lighter profile.';
  if(s.heel==='slight')return 'We take a little off the back of the heel, just enough to soften its line.';
  if(s.sole==='vibram')return 'The round studs sit under the forefoot and heel. The waist between them stays smooth.';
  if(s.sole==='jr')return 'We use oak-bark tanned leather for the JR sole. Look for the stamp under the forefoot.';
  if(s.sole==='topy')return 'We fit the thin Vibram Topy protector under the forefoot, leaving the leather waist exposed.';
  if(s.sock==='full')return 'The full sock liner carries the lining leather from heel to toe. We’ll confirm availability and price.';
  if(s.lining) return 'We match the sock liner to the '+value('lining',s).toLowerCase()+' lining. Both use vegetable-tanned leather.';
  if(s.last!==stock.last) return 'Look down at the toe to see the shape of the '+s.last.toUpperCase()+' last. We can check the fit with you.';
  if(s.edge==='natural' && s.upper==='tobacco')return 'We leave the edge natural to pick up the warm tones of the tobacco suede.';
  if(s.edge==='natural')return 'The pale edge traces the curve of the boot from heel to toe.';
  if(s.edge==='brown')return 'We stain the edge dark brown to soften the contrast between upper and sole.';
  return ({
    grain:'Follow the grain across the toe, where the leather stretches over the last.',
    museum:'Each hide has its own marbling. The pattern will vary on your pair.',
    plain:'A black edge keeps the eye on the way the calf catches the light.',
    suede:'Brush the nap in either direction and the suede takes on a different shade.',
    patina:hide.story
  })[hide.family];
}
function renderEditor(){
  const k=active, menu=k==='list';
  // Keep the choice names in view even when there is a pending MTO bar.
  const guide=find('#detail-notes'), grid=find('#choices');
  preview.ribbon(grid,[k,pair.upper].join('/'));
  if(k==='waist'||k==='lining')grid.after(guide);
  else grid.before(guide);
  advice.detail(k,pair);
  find('#edit-back').hidden=menu;
  find('.finish').textContent='View Boot';
  if(menu)find('#edit-title').innerHTML='<em>Your</em> SoHo';
  else find('#edit-title').textContent=parts[k][0];
  find('#maker-note').hidden=!menu;
  find('#maker-note').textContent=menu?makerNote(pair):'';
  find('#hint').textContent=menu?"":parts[k][2];
  const note=find("#implication");
  note.hidden=true;
  // Keep the comparison line at the same height once the buyer selects a waist.
  if(k==="waist"){
    note.innerHTML=pair.waist
      ? "Standard "+workshop.standardSPI+" SPI · Artisanal "+workshop.artisanSPI+" SPI"
      : "Artisanal · "+commitment.timing("artisanal","artisanal");
    note.hidden=false;
  }
  if(menu) {
    find('#choices').innerHTML=Object.entries(parts).map(([part,[title]])=>{
      const summary=part==='extras'?[pair.plate&&'Toe plate',pair.trees&&'Shoe trees'].filter(Boolean).join(', ')||'None':part==='lining'?(pair.lining?value(part,pair):'House')+' · '+value('sock',pair).toLowerCase():value(part,pair);
      const swatch=part==='upper'?'<span class="hide-cut" aria-hidden="true">'+leatherBook.sample(topLayer(pair))+'</span>':'';
      return '<button class="line" data-part="'+part+'"><strong>'+title+'</strong><small>'+swatch+'<span>'+summary+'</span></small><span class="detail-arrow" aria-hidden="true"></span></button>';
    }).join('')+'<button class="full" data-act="bespoke">A Personal Fit or a New Pattern &nbsp; →</button>';
    return;
  }
  if(k==="upper"){paintLeathers("editor");return;}
  if(k==="extras"){
    find("#choices").innerHTML=(canPlate(pair)?item('plate',!pair.plate,'Triumph toe plate',pairStudy.picture(pair,"tile-plate","plate"),pair.plate?'Remove':'Add'):'<p class="full">A toe plate needs a plain leather or JR sole.</p>')+
      item('trees',!pair.trees,'Lasted shoe trees',pairStudy.picture(pair,"tile-trees","trees"), pair.trees?'Remove':'Add')+
      '<button class="full" data-part="sole">Choose the Sole →</button>';
    return;
  }
  if(k==='last') find('#hint').textContent=pair.last==='y05'?parts.last[2]:fitNotes[pair.last];
  const fullRubberWaist=k==="waist" && pair.sole==="vibram";
  const options=workshop.finishOptions(k,pair,parts[k][1]);
  if(fullRubberWaist)options.unshift({value:"",title:value("waist",stock),description:"A low, even profile under the arch."});
  let choices=options.map(o=>item(k,o.value,o.title,
    pairStudy.picture(nextPair(k,o.value),"tile-"+k+"-"+o.value,k==="heel"?"heelTile":k==="waist"?"waistTile":k),
    k==="waist"||k==="sole"?o.description:"")).join("");
  if(k==="lining")choices=linerChoices(pair)+choices;
  if(k==="last")choices='<button class="full" data-act="compareLast">Compare Our Lasts ↓</button>'+choices;
  choices+=workshop.finishNote(k,pair);
  if(!fullRubberWaist&&["lining","waist"].includes(k))choices+='<button class="full" data-key="'+k+'" data-value="" aria-pressed="'+(!pair[k])+'">'+value(k,stock)+[changeCost(nextPair(k,""))].filter(Boolean).map(text=>" · "+text).join("")+'</button>';
  if(k==="waist"){
    find('#edit-title').textContent='Waist & Finish';
    find('#hint').textContent="We hand-welt every SoHo. SPI tells you how many stitches we sew per inch along the sole.";
    choices+='<button class="full" data-part="heel">Refine the Heel →</button>';
  }
  if(k==="waist" && pair.waist){
    const premium=price(pair)-price({...pair,waist:""});
    find('#hint').textContent=value("upper",pair)+" · "+pair.last.toUpperCase()+" · "+value("heel",pair)+". Artisanal adds $"+premium+" to this design"+(premium<300?" because it includes your "+(pair.plate?"toe plate":pair.sole==="topy"?"Topy protector":"Vibram sole"):"")+".";
  }
  if(k==="sole"){
    if(pair.plate) find('#hint').textContent+=" Switching to rubber removes the toe plate.";
    if(pair.waist!=="fiddleback")choices+='<button class="full" data-part="waist">Sculpt the Waist · Artisanal →</button>';
    choices+='<button class="full" data-part="extras">Toe Protection &amp; Shoe Trees →</button>';
  }
  if(k==='waist')choices+='<button class="full" data-dialog="compare" data-finishing>Explore the Finishing →</button>';
  if(['heel','lining','last'].includes(k))choices+='<button class="full" data-request="'+k+'">'+({heel:'Ask About a Seamless Heel',lining:'Request Another Lining Colour',last:'Ask About a Sharper Shape'})[k]+' →</button>';
  find('#choices').innerHTML=choices;
}
let menuScroll=0, productScroll=0, activePoint='';
function edit(part) {
  const previous=active, scroller=find('.edit-scroll');
  const fromPoint=document.activeElement?.closest('#points [data-part]');
  if(previous==='list')activePoint=fromPoint?.dataset.part||'';
  const mobile=matchMedia('(max-width:800px),(max-width:950px) and (max-height:490px)').matches;
  if(!previous && part){
    productScroll=scrollY;
    menuScroll=0;
  }
  if(previous==='list')menuScroll=scroller.scrollTop;
  leatherBook.setOpen("editor",part==="upper");
  if(active!==part)find('#detail-notes').open=false;
  if(part==="extras"&&active!==part)accessoryFocus="";
  active=part;
  render();
  if(active){
    if(mobile)window.scrollTo({top:0,behavior:'instant'});
    scroller.scrollTop=part==='list'?menuScroll:0;
    if(part==='upper')leatherBook.revealSelection(find('#editor-leathers'));
    const origin=part==='list' && previous && find((activePoint?'#points':'#choices')+' [data-part="'+(activePoint||previous)+'"]');
    (origin||find('#edit-title')).focus({preventScroll:true});
  }else{
    if(mobile && previous)window.scrollTo({top:productScroll,behavior:'instant'});
    find('.explore [data-act=edit]').focus({preventScroll:true});
  }
}
const emptyPanel=panel.cloneNode(true);
function modal(title,html,fromReview) {
  const view=fromReview?emptyPanel.cloneNode(true):panel;
  view.querySelector('#heading').textContent=title;
  view.querySelector('#content').innerHTML=html;
  studioSheet.open(view,fromReview);
}
function rows(s){
  return [...fields.map(k=>[specsByPart[k][0],k==="upper"?leatherBook.label(topLayer(s)):k==="sock"?linerLabel(s):value(k,s)]),["Toe plate",s.plate?"Triumph":"None"],["Shoe trees",s.trees?"Lasted":"None"]];
}
function comparison(other=null,previous=false) {
  pairStudy.open(other,previous);
}
function collection(){
  modal("Your Saved Pairs",'<p>'+(saved.length?(local?"Saved on this device.":"Saved for this visit."):"Save a pair to compare it with another design.")+'</p>'+
    (saved.some(s=>same(s,pair))?'':'<button class="button" data-act="bookmark">Save This Pair</button>')+
    saved.map((s,i)=>'<div class="shortlist"><button data-restore="'+i+'">'+pairStudy.miniature(s,"saved"+i)+'<span><strong>'+value("upper",s)+'</strong><small>'+services[line(s)]+' · '+cost(s)+'</small><small>'+changes(s).filter(k=>k!=="upper").map(k=>value(k,s)).concat(s.plate?["Toe plate"]:[],s.trees?["Shoe trees"]:[]).join(" · ")+'</small></span></button><div>'+(same(s,pair)?'<small>Current</small>':'<button class="text-link" data-against="'+i+'">Compare</button>')+'<br><button class="text-link" data-remove="'+i+'">Remove</button></div></div>').join(''));
}
function review(bespoke=false){
  if(!bespoke && pending())return comparison(pending(),true);
  concierge.review(pair,bespoke);
}
let photoRequest=0;
async function photo(i){
  const selected=pair.upper!=="tobacco" && topLayer(pair).image;
  const count=gallery.length+(selected?1:0);
  const index=photoIndex=(i+count)%count;
  const request=++photoRequest;
  const shot=gallery[index];
  const title=shot?'Tobacco suede · '+shot.label:value('upper',pair);
  const image=new Image();
  image.id="photograph";
  image.dataset.index=index;
  image.alt=shot?shot.alt:"SoHo in "+title;
  image.src="assets/"+(shot?'soho-'+(index+1)+'.webp':selected);
  try { await image.decode(); }
  catch {
    if(request===photoRequest)find('#photo-name').textContent='Photo unavailable · Try another view';
    return;
  }
  if(request!==photoRequest)return;
  preview.photograph(image);
  find('#photo-name').textContent='Photograph · '+title;
}
const actions={
  compareLast:()=>find("#last-comparison").scrollIntoView({block:"start"}),
  closest:()=>{studioSheet.back(); update(readyPair());edit("");},
  edit:()=>edit('list'),done:()=>edit(''),undo,keep:()=>resolvePreview(true),restore:()=>resolvePreview(false),
  bookmark:()=>{actions.save();collection();},
  save:()=>{if(saved.some(s=>same(s,pair)))collection();else{saved.unshift(pair);storePairs();}},
  inspect:()=>{photo(pair.upper==="tobacco"?4:topLayer(pair).image?gallery.length:2);photos.showModal();},
  photos:()=>{photo(pair.upper!=="tobacco" && topLayer(pair).image?gallery.length:0);photos.showModal();},next:()=>photo(photoIndex+1),prev:()=>photo(photoIndex-1),
  review:()=>review(),bespoke:()=>review(true),comparePair:()=>comparison(),difference:()=>comparison(pending(),true),collection
};
all("[data-custom-term]").forEach(slot=>slot.innerHTML=commitment.link(slot.dataset.customTerm));
all("#points button").forEach(b=>b.setAttribute("aria-label",b.textContent));

document.addEventListener('click',e=>{
  const id=active?"editor":"main";
  if(leatherBook.opened.has(id)&&!e.composedPath().some(n=>n.classList?.contains('hide-library'))){
    leatherBook.setOpen(id,false);
    paintLeathers(id);
  }
  const b=e.target.closest('button');
  if(!b)return;
  const d=b.dataset;
  if(b.matches('.dismiss'))return b.closest('#studio-sheet')?studioSheet.back():b.closest('dialog').close();
  if(d.terms)return commitment.open(b,d.terms==='baseline'?pending():pair);
  if(d.request)return workshop.open(d.request,pair,b);
  if(d.advice)return advice.open(d.advice,null,null,b);
  if(d.dialog){
    if(d.finishing!==undefined)find('.finish-sheet').open=true;
    const target=find("#"+d.dialog);
    studioSheet.open(target,b);return;
  }
  if(d.service){
    studioSheet.back();
    if(d.service==="bespoke")return review(true);
    if(d.service==="rtw"){
      update(readyPair());
      edit("");return review();
    }
    if(d.service==="mto" && pair.waist)update({...pair,waist:""});
    edit(d.service==="artisanal"?"waist":"list");
    if(!matchMedia('(max-width:800px)').matches)find('.showroom').scrollIntoView({block:'start'});
    return;
  }
  if(d.part){
    // iOS can dispatch a tap without first focusing the button.
    if(b.closest('#points'))b.focus({preventScroll:true});
    return edit(d.part);
  }
  if(d.key){
    if(d.key==="upper")leatherBook.setOpen(active?'editor':'main',false);
    const v=d.value==="true"?true:d.value==="false"?false:d.value;
    if(active==="extras")accessoryFocus=d.key;
    const next=nextPair(d.key,v);
    if(d.key==='upper'&&same(pair,next))paintLeathers(active?'editor':'main');
    else update(next);
    if(d.key==="upper"){
      if(active)find('.edit-scroll').scrollTop=0;
      const target=b.closest('.house-stock')?' .house-stock [aria-pressed=true]':' .hide-trigger';
      find((active?'#choices':'#palette')+target)?.focus({preventScroll:true});
      return;
    }
    if(active){
      const chosen=find('#choices [data-key="'+d.key+'"][aria-pressed=true]');
      chosen?.focus({preventScroll:true});
      if(chosen){
        // The new service bar may occupy space previously used by this option.
        const pane=find('.edit-scroll'), area=pane.getBoundingClientRect(), rect=chosen.getBoundingClientRect();
        if(d.key==="sock" || (d.key==="waist" && !chosen.classList.contains("full")))pane.scrollTop=0;
        else if(rect.height>area.height-12)pane.scrollTop+=rect.top-area.top-5;
        else if(rect.bottom>area.bottom)pane.scrollTop+=rect.bottom-area.bottom+6;
        else if(rect.top<area.top)pane.scrollTop+=rect.top-area.top-6;
      }
    }
    return;
  }
  if(d.restore){studioSheet.back();update(saved[+d.restore]);edit("");return;}
  if(d.against)return comparison(saved[+d.against]);
  if(d.remove){saved.splice(+d.remove,1);storePairs();collection();return;}
  if(d.act)actions[d.act]?.();
});
photos.onkeydown=e=>{if(e.key==="ArrowLeft")actions.prev();if(e.key==="ArrowRight")actions.next();};
document.addEventListener("keydown",e=>{
  if(e.key!=="Escape"||find("dialog[open]")||!find("#light-clock").hidden)return;
  const id=active?"editor":"main";
  if(leatherBook.opened.has(id)){
    leatherBook.setOpen(id,false);paintLeathers(id);
    find('[data-shelf="'+id+'"] .hide-trigger').focus({preventScroll:true});
  }else if(active)edit(active==="list"?"":"list");
});
// Choose from exactly the same shelf for prediction and selection. Only
// warm one candidate when a horizontal gesture actually has a direction.
let start, predicted;
const canvas=find(".canvas");
function adjacent(touch,threshold){
  if(!start||active)return;
  const dx=touch.clientX-start.clientX;
  if(Math.abs(dx)<=threshold||Math.abs(dx)<=Math.abs(touch.clientY-start.clientY)*2)return;
  const material=topLayer(pair);
  const list=material.image||material.palette?leathers.filter(o=>o.image||o.palette):leathers.filter(o=>o.swatch&&o.family===material.family);
  return list[(list.indexOf(material)+list.length+(dx<0?1:-1))%list.length];
}
canvas.addEventListener("touchstart",e=>{
  predicted=null;
  start=e.touches.length===1&&!e.target.closest('.light-clock')?e.touches[0]:null;
},{passive:true});
canvas.addEventListener("touchmove",e=>{
  if(!start||predicted||navigator.connection?.saveData)return;
  const next=adjacent(e.touches[0],12);
  if(!next)return;
  predicted=next;
  materials.prepare(next.value);
},{passive:true});
canvas.addEventListener("touchcancel",()=>{start=null},{passive:true});
canvas.addEventListener("touchend",e=>{
  const next=adjacent(e.changedTouches[0],55);
  start=null;
  if(!next)return;
  leatherBook.setOpen("main",false);
  update(nextPair("upper",next.value));
},{passive:true});
render();

pairStudy.start();
if(location.hash==='#stitch-guide'||location.hash==='#finishes')find(location.hash).open=true;
if(location.hash==='#advice')advice.open('start');
if(location.hash==='#fitting-book')advice.open('fit');
// A link from the study is a reversible preview and never a committed order.
const initialLeather=new URLSearchParams(location.search).get('hide');
if(leathers.some(m=>m.value===initialLeather))update(nextPair('upper',initialLeather));
const initialDetail=new URLSearchParams(location.search).get("detail");
const initialSole=new URLSearchParams(location.search).get("sole");
if(["sole","waist"].includes(initialDetail)&&!find("dialog[open]")){
  if(["topy","vibram","jr"].includes(initialSole))update(nextPair("sole",initialSole));
  const waist=new URLSearchParams(location.search).get("waist");
  if(waists.some(o=>o.value===waist))update(nextPair("waist",waist));
}
if((initialDetail==="list"||Object.hasOwn(parts,initialDetail)) && !find("dialog[open]"))edit(initialDetail);
if(location.hash==='#final-sale' && !find('dialog[open]'))commitment.open();
