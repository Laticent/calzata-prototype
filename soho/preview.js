// A single motion policy for photographs, texture and illustration. The view
// owns its space. Only finished layers animate, never the container or text.
window.preview = (() => {
  const slots = new WeakMap();
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const timing = {profile:120, detail:120, gallery:160, sample:100, light:105};
  let serial = 0;

  function fade(node,kind='sample',from=0,to=1){
    if(reduced.matches || !node.animate) return null;
    return node.animate([{opacity:from},{opacity:to}],
      {duration:timing[kind],easing:'cubic-bezier(.4,0,.2,1)'});
  }
  function reset(host){
    const slot=slots.get(host);
    slot?.finish?.();
    slots.delete(host);
    host.removeAttribute('aria-busy');
    host.replaceChildren();
  }
  function dissolve(slot,old,node,kind){
    if(!old){
      if(kind==='detail')fade(node,kind,.6);
      return;
    }
    old.setAttribute('aria-hidden','true');
    const incoming=fade(node,kind);
    if(!incoming){old.remove();return}
    // Complementary opacity on isolated planes prevents dark double shadows
    // and avoids the final snap when the camera or outline changes.
    let outgoing;
    if(kind!=='profile' && CSS.supports('mix-blend-mode','plus-lighter')){
      node.style.mixBlendMode='plus-lighter';
      outgoing=fade(old,kind,1,0);
      outgoing.effect.updateTiming({fill:'forwards'});
    }
    const finish=slot.finish=()=>{
      if(slot.finish!==finish)return;
      slot.finish=null;
      incoming.cancel();
      outgoing?.cancel();
      old.remove();
      node.style.removeProperty('mix-blend-mode');
      node.style.removeProperty('z-index');
    };
    incoming.onfinish=finish;
  }
  function swap(host,key,draw,kind='detail'){
    let slot=slots.get(host);
    if(!slot){
      host.replaceChildren();
      slot={};
      slots.set(host,slot);
    }
    if(slot.pending?.key===key)return slot.pending.ready;
    slot.pending?.node.remove();
    slot.pending=null;
    slot.retry?.remove();
    if(slot.current?.key===key){
      host.setAttribute('aria-busy','false');
      return;
    }
    slot.finish?.();
    const template=document.createElement('template');
    template.innerHTML=draw('surface-'+ ++serial);
    const node=template.content.firstElementChild;
    if(!node)return reset(host);
    const incoming=slot.pending={key,node};
    const latest=()=>slots.get(host)===slot && slot.pending===incoming;
    node.style.opacity='0';
    node.setAttribute('aria-hidden','true');
    host.setAttribute('aria-busy','true');
    const sources=new Map();
    for(const image of node.querySelectorAll('image')){
      const url=image.getAttribute('href');
      if(sources.has(url))continue;
      sources.set(url,new Promise((resolve,reject)=>{
        image.onload=()=>image.decode?image.decode().then(resolve,reject):resolve();
        image.onerror=reject;
      }));
    }
    // Keep the incoming technical drawing first in the DOM for inspection.
    if(kind==='profile')host.append(node);
    else {
      if(slot.current)node.style.zIndex='1';
      host.prepend(node);
    }
    const ready=[...sources.values()];
    if(node.localName==='img')ready.push(node.decode());
    for(const part of node.querySelectorAll('[data-optics]'))ready.push(host.ownerDocument.defaultView.sohoLight?.illuminate?.(part));
    return incoming.ready=Promise.all(ready).then(()=>{
      if(!latest())return;
      const old=slot.current?.node;
      slot.current=incoming;
      slot.pending=null;
      node.removeAttribute('aria-hidden');
      node.style.removeProperty('opacity');
      host.setAttribute('aria-busy','false');
      dissolve(slot,old,node,kind);
    },()=>{
      if(!latest())return;
      node.remove();
      slot.pending=null;
      host.setAttribute('aria-busy','false');
      // The small decorative chip already lives inside a button. Never
      // display a previous finish or insert a second button on failure.
      if(host.classList.contains('sample-space'))return reset(host);
      const retry=slot.retry=document.createElement('button');
      retry.className='preview-retry';
      retry.textContent='Preview unavailable · Retry';
      retry.onclick=()=>swap(host,key,draw,kind);
      host.append(retry);
    });
  }
  function show(host,pair,draw,view='profile'){
    const key=[view,pair.upper,pair.edge,pair.heel,pair.sole,pair.plate,pair.waist];
    if(view!=='profile')key.push(pair.last,pair.lining,pair.sock,pair.trees);
    return swap(host,key.join('/'),draw,view==='profile'?'profile':'detail');
  }
  // The gallery caption and image change together after decode.
  function photograph(image){
    const host=document.querySelector('.photo-stage');
    const slot=slots.get(host)||{};
    slots.set(host,slot);
    slot.finish?.();
    const old=host.querySelector('#photograph');
    old?.removeAttribute('id');
    host.append(image);
    if(old?.hasAttribute('src'))dissolve(slot,old,image,'gallery');
    else { old?.remove(); fade(image,'gallery'); }
  }
  // A first reveal is separate from replacing an existing layer. Limit it
  // to the artwork itself. Persistent house swatches never replay on selection.
  document.addEventListener('load',event=>{
    const img=event.target;
    if(img.localName==='img'&&img.matches('.feature-photo img, .hide-cut img, .hide-pop img, .hide-trigger > img, .hide-article img, #craft img, .wrap img')){
      fade(img,'sample',.45);
    }
  },true);
  // Button-driven A/B flips dissolve only the disappearing side. Dragging
  // remains one-to-one with the finger and cancels any unfinished flip.
  const flips=new WeakMap();
  function compare(stage,planes,from,to,button){
    flips.get(stage)?.cancel();
    if(!button||reduced.matches||from===to||!(to===100||to===0))return;
    const old=planes[to===100?1:0];
    if(!old?.animate)return;
    const clipPath=to===100?'inset(0 0 0 '+from+'%)':'inset(0 '+(100-from)+'% 0 0)';
    const still={clipPath,zIndex:1};
    flips.set(stage,old.animate([{...still,opacity:1},{...still,opacity:0}],
      {duration:timing.profile,easing:'ease-in-out'}));
  }
  // Do not replay the entire ribbon when a single tick or price changes.
  function ribbon(root,key){
    root.classList.toggle('reveal-options',root.dataset.ribbon!==key);
    root.dataset.ribbon=key;
  }
  return {show,swap,reset,fade,photograph,compare,ribbon};
})();
