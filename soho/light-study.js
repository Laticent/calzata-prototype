// A view preference shared by the product, the comparison and the last guide.
// This is a relative studio-light simulation. It never edits a pair or a source asset.
window.sohoLight=(()=>{
  const defs=find('.gallery-clip-definitions defs');
  const {settings}=studioOptics;
  const hints={
    suede:['The nap looks cooler where the morning light falls.','','Low light picks out the nap along the instep.','Soft reflections trace the curve of the toe.'],
    plain:['A narrow reflection runs down the smooth calf.','','A low sun brings a warm sheen to the toe.','Look for the fine highlight along the instep.'],
    museum:['Cool light draws out the darker pools of colour.','','Warm light brings out the contrast in the marbling.','The darker tones of the hide draw closer together.'],
    grain:['Light from the heel side picks out the raised grain.','','Low light grazes the grain across the vamp.','The grain catches small reflections on the curves.'],
    patina:['Cool light brings out the edges of the burnishing.','','Notice how the warm light changes the hand finish.','The burnished toe deepens in the softer light.']
  };
  let index=1, originalStory='', lastBuild=null;
  function describe(){
    const story=find('#story');
    if(lastBuild!==pair || !story.dataset.simulated || story.textContent!==story.dataset.simulated)originalStory=story.textContent;
    lastBuild=pair;
    const tip=hints[topLayer(pair).family]?.[index];
    story.textContent=tip||originalStory;
    story.dataset.simulated=tip||'';
  }
  const toggle=find('#lighting');
  const point=t=>[10+160*t,37-82*t*(1-t)];
  const ticks=Array.from({length:25},(_,n)=>{
    const [x,y]=point(n/24);
    if(n%8===0)return '<circle cx="'+x+'" cy="'+y+'" r="2.6" fill="#ead7b2" stroke="none"/>';
    return '<path d="M'+x+' '+y+'v'+(n%4===0?5:2.5)+'" transform="rotate('+((n-12)*2.2)+' '+x+' '+y+')"/>';
  }).join('');
  const controls=all('[data-dial]').map(root=>{
    root.innerHTML='<div class="sun-path"><svg viewBox="0 0 180 48" preserveAspectRatio="none" aria-hidden="true" stroke="currentColor" fill="none" stroke-width=".75">'+
      '<path d="M10 37 Q90 -4 170 37"/>'+ticks+'</svg><i aria-hidden="true"></i>'+
      '<input type="range" min="0" max="3" step="1" value="1" aria-label="'+root.dataset.dial+' lighting" aria-describedby="light-note"></div>'+
      '<output aria-live="off"><span></span><small></small></output>';
    const input=root.querySelector('input');
    input.oninput=()=>show(+input.value);
    return {root,input,name:root.querySelector('output span'),note:root.querySelector('output small')};
  });
  // Only the technical illustrations and editable overlays need live SVG
  // light. sRGB here avoids the loss of dark steps in 8-bit linear filters.
  const fields=new Map(), installed=new Map();
  function field(top,family,article,finish,mode){
    const key=[top,family,article,finish,mode].join('-');
    if(fields.has(key))return fields.get(key);
    const preset=settings[mode],profile=materials.get({article,family,value:finish});
    const canvas=document.createElement('canvas'), w=canvas.width=top?88:136,h=canvas.height=88;
    const ctx=canvas.getContext('2d'), gain=ctx.createImageData(w,h), gloss=ctx.createImageData(w,h);
    for(let j=0;j<h;j++)for(let i=0;i<w;i++){
      const u=(i+.5)/w,v=(j+.5)/h;
      const [energy,shine]=studioOptics.field(u,v,top,family,profile,mode);
      const pos=(j*w+i)*4;
      for(let c=0;c<3;c++){
        gain.data[pos+c]=Math.round(255*(energy*preset.rgb[c]+preset.fill*.65*(1-preset.rgb[c]))**.46/1.3);
        gloss.data[pos+c]=Math.round(255*shine*(.34+.66*preset.rgb[c])*.54);
      }
      gain.data[pos+3]=gloss.data[pos+3]=255;
    }
    const maps=[gain,gloss].map(map=>{ctx.putImageData(map,0,0);return canvas.toDataURL()});
    fields.set(key,maps);
    return maps;
  }
  // Decode each light field once per finish. Keep the previous rendering
  // on screen until both maps are available. A filter may be shared by
  // several views with the same crop, or by both pairs.
  const decoded=new Map();
  function ready(url){
    if(!decoded.has(url)){
      const img=new Image();
      img.src=url;
      decoded.set(url,img.decode().then(()=>img));
    }
    return decoded.get(url);
  }
  function prepare(node,mode){
    const {optics,article,finish,frame,top}=node.dataset;
    const key=[optics,article,finish,frame,top,mode].join(':');
    if(installed.has(key))return installed.get(key);
    const id='relief-'+installed.size;
    const [x,y,w,h]=frame.split(' ').map(Number);
    const rect='x="'+(x-4)+'" y="'+(y-4)+'" width="'+(w+8)+'" height="'+(h+8)+'"';
    const [diffuse,specular]=field(!!top,optics,article,finish,mode);
    // The SVG renderer can resolve feImage after HTML decode. An opaque
    // neutral gain (1/1.3 in sRGB) keeps the boot visible meanwhile.
    defs.insertAdjacentHTML('beforeend',`<filter id="${id}" filterUnits="userSpaceOnUse" ${rect} color-interpolation-filters="sRGB">
      <feFlood flood-color="#c4c4c4" result="neutral"/>
      <feImage href="${diffuse}" ${rect} preserveAspectRatio="none" result="map"/>
      <feComposite operator="over" in="map" in2="neutral" result="gain"/>
      <feComponentTransfer in="SourceGraphic" result="guarded">
        ${settings[mode].rgb.map((factor,c)=>{
          const peak=((settings[mode].fill+settings[mode].key)*factor+settings[mode].fill*.65*(1-factor))**.46;
          const table=Array.from({length:33},(_,j)=>{
            const t=j/32*peak;
            return ((t<.78?t:.78+.22*(1-Math.exp(-((t-.78)/.22))))/peak).toFixed(5);
          });
          return '<feFunc'+'RGB'[c]+' type="table" tableValues="'+table.join(' ')+'"/>';
        }).join('')}
      </feComponentTransfer>
      <feComposite operator="arithmetic" k1="1.3" in="guarded" in2="gain" result="lit"/>
      <feImage href="${specular}" ${rect} preserveAspectRatio="none" result="reflection"/>
      <feBlend mode="screen" in="lit" in2="reflection"/>
      <feComposite operator="in" in2="SourceAlpha"/>
    </filter>`);
    const pending=Promise.all([ready(diffuse),ready(specular)]).then(()=>id,()=>null);
    installed.set(key,pending);
    return pending;
  }
  // A local reference reuses the finished artwork. Only its light changes.
  // Never clone the SVG, duplicate its IDs, or animate the surrounding page.
  function easeLight(node){
    if(matchMedia('(prefers-reduced-motion: reduce)').matches ||
       !node.closest('#pair,.reveal-layer,#last-view,#study-art') ||
       node.closest('[aria-busy=true]') || !node.animate)return;
    const ns='http://www.w3.org/2000/svg';
    const subject=node.firstElementChild;
    if(!subject?.hasAttribute('data-light-source'))return;
    node.parentElement.querySelector(':scope > [data-previous-light]')?.remove();
    const copy=document.createElementNS(ns,'use');
    copy.setAttribute('href','#'+subject.id);
    copy.setAttribute('data-previous-light','');
    copy.setAttribute('aria-hidden','true');
    if(node.hasAttribute('transform'))copy.setAttribute('transform',node.getAttribute('transform'));
    copy.style.filter=node.hasAttribute('data-optics')?node.style.filter:
      index===1?'none':'url(#cast-'+index+')';
    node.after(copy);
    const anim=preview.fade(copy,'light',1,0);
    if(anim)anim.onfinish=()=>copy.remove();
    else copy.remove();
  }
  // A plate contains the upper and its original shadow, welt and heel.
  // Editable components sit above it. Never relight the plate a second time.
  function stage(node,mode){
    const key=node.dataset.profile;
    // Plain profiles carry their own light. Skip generating a live filter
    // unless this drawing actually adds a vector edge, sole or cutaway.
    const live=!key||node.querySelector('[data-accessories] > *');
    const overlay=mode===1||!live?Promise.resolve(''):prepare(node,mode);
    if(!key)return overlay.then(filter=>({filter}));
    const href=materials.plate(key,mode);
    const active=Array.from(node.querySelectorAll('[data-plate]'));
    if(active.every(img=>img.getAttribute('href')===href))return overlay.then(filter=>({filter}));
    // Decode in the SVG itself. A decoded HTML Image alone is insufficient
    // in WebKit, especially during a rapid change of material and light.
    const swaps=active.map(old=>{
      const next=old.cloneNode(false);
      next.removeAttribute('data-plate');
      next.style.opacity='0';
      const ready=new Promise((resolve,reject)=>{
        next.onerror=reject;
        next.onload=()=>next.decode?next.decode().then(resolve,reject):resolve();
      });
      next.setAttribute('href',href);
      old.before(next);
      return {old,next,ready};
    });
    return Promise.all([overlay,...swaps.map(s=>s.ready)]).then(([filter])=>({filter,swaps}),()=>({filter:null,swaps}));
  }
  function discard(node,state){
    if(state.swaps){
      for(const {next} of state.swaps)if(!next.hasAttribute('data-plate'))next.remove();
    }
  }
  function apply(node,state,animate=false){
    const {filter,swaps}=state;
    if(filter===null||!node.isConnected)return discard(node,state);
    const overlays=node.dataset.profile?node.querySelectorAll('[data-accessories]'):[node];
    for(const layer of overlays)layer.style.filter=filter?'url(#'+filter+')':'';
    if(!swaps)return;
    node.querySelectorAll('[data-prior]').forEach(n=>n.remove());
    for(const {old,next} of swaps){
      old.removeAttribute('data-plate');
      old.setAttribute('data-prior','');
      next.setAttribute('data-plate','');
      next.style.removeProperty('opacity');
      const anim=animate&&!node.closest('[aria-busy=true]')&&preview.fade(old,'light',1,0);
      if(anim)anim.onfinish=()=>old.remove();
      else old.remove();
    }
  }
  async function illuminate(node){
    const mode=index;
    const state=await stage(node,mode);
    if(mode!==index){discard(node,state);return}
    apply(node,state);
  }
  function dial(n){
    const s=settings[n],neutral=n===1;
    const [x,y]=point(n/3);
    // Keep the action label and its hit area fixed. Show the light name
    // inside the dial, and keep simulation status with the image source.
    describeSource(!neutral);
    toggle.dataset.index=n;
    toggle.classList.toggle('simulating',!neutral);
    toggle.setAttribute('aria-label','Light · '+s.name+(neutral?'':' · Simulated'));
    for(const {root,input,name,note} of controls){
      input.value=String(n);
      input.setAttribute('aria-valuetext',s.name+' · '+(neutral?s.line:'Simulated '+s.line.toLowerCase()));
      root.style.setProperty('--cx',x/180*100+'%');
      root.style.setProperty('--cy',y/48*100+'%');
      name.textContent=s.name;
      note.textContent=root.id==='light-clock'?s.line:(neutral?'Studio reference':'Simulated light');
      root.dataset.index=n;
    }
  }
  let request=0;
  async function show(n){
    const ticket=++request;
    dial(n);
    // Prepare both sides of a comparison together. If the user changes the
    // leather while loading, include the newly inserted pair in the commit.
    const scenes=new Map();
    while(ticket===request){
      const added=all('[data-optics]').filter(node=>!scenes.has(node));
      if(!added.length)break;
      await Promise.all(added.map(async node=>scenes.set(node,await stage(node,n))));
    }
    if(ticket!==request){
      for(const [node,state] of scenes)discard(node,state);
      return;
    }
    if([...scenes].some(([node,state])=>node.isConnected&&state.filter===null)){
      for(const [node,state] of scenes)discard(node,state);
      dial(index);
      return;
    }
    if(n!==index)all('.lit-study:not([data-profile])').forEach(easeLight);
    for(const [node,state] of scenes)apply(node,state,n!==index);
    index=n;
    const s=settings[n],neutral=n===1;
    document.documentElement.dataset.light=n;
    document.documentElement.style.setProperty('--light-name',neutral?'none':'" · '+s.name+' (simulated)"');

    describeSource(!neutral);
    scheduleWarm();
    describe();
  }
  // Reapply the current study only to replaced artwork. A/B wipes change the
  // clip boundary alone and never trigger an expensive illumination pass.
  new MutationObserver(records=>{
    if(index===1)return;
    for(const record of records)for(const node of record.addedNodes){
      if(node.nodeType!==1 || node.closest('defs'))continue;
      if(node.matches('[data-optics]'))illuminate(node);
      node.querySelectorAll('[data-optics]').forEach(illuminate);
    }
  }).observe(document.body,{childList:true,subtree:true});
  // Warm only the active boots when the buyer asks for light studies.
  // Use a short delay so swiping through finishes cannot fetch a catalogue.
  let timer;
  function scheduleWarm(){
    clearTimeout(timer);
    if(navigator.connection?.saveData)return;
    timer=setTimeout(()=>{
      if(index===1&&find('#light-clock').hidden&&!find('#duo').open)return;
      const keys=new Set(all('#pair [data-profile],#reveal [data-profile],#study-art [data-profile]')
        .filter(node=>node.getClientRects().length).map(node=>node.dataset.profile));
      for(const k of keys)for(const m of [0,1,2,3])if(m!==index)materials.prepare(k,m);
    },160);
  }
  find('#lighting').addEventListener('click',scheduleWarm);
  new MutationObserver(()=>{if(index!==1||!find('#light-clock').hidden)scheduleWarm()})
    .observe(find('#pair'),{childList:true});
  show(1);
  const initial=settings.findIndex(s=>s.name===new URLSearchParams(location.search).get('lamp'));
  if(initial>=0&&initial!==1)show(initial);
  return {describe,illuminate};
})();
