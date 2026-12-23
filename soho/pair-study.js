window.sohoComparison=(()=>{
  const mode=new URLSearchParams(location.search).get("compare");
  const copy=s=>Object.fromEntries(Object.keys(stock).map(k=>[k,s[k]]));
  function trace(old,next){
    if(line(next)==="rtw")return copy(next);
    const origin=next.origin || (line(old)==="rtw"?copy(old):old.origin) || housePair(next.upper);
    const previousMto=line(next)==="artisanal"?(next.previousMto || (line(old)==="mto"?copy(old):null)):null;
    return {...copy(next),origin,previousMto};
  }

  // The build maps 32 shared landmarks to the calf photograph. Keep one
  // camera, welt line, lighting frame and heel pivot for every leather.
  const cut={seam:"M142 569C212 571 249 574 298 582C388 590 392 614 476 616C584 619 739 611 803 597",heel:[142,569,637,144,.20],frame:[130,229,683,412]};
  const unit=683/704;
  const profileBox=[130-38*unit,641-467*unit,780*unit,499*unit];
  function detail(s,id,view){
    const material=topLayer(s);
    const base=catalogue[s.upper]?s.upper:material.family==="suede"?"brown":"black";
    const [x,y,w,h]=cut.frame;
    const [bx,by,bottom,rear,nativeSlope]=cut.heel;
    const section=view==="lining"||view==="trees";
    const box=section?[-21,-15,642,402]:view==="heelTile"?[rear-23,by-25,242,113]:
      view==="heel"?[rear-26,by-61,265,153]:view==="edge"?[x+w-309,y+h-136,334,168]:profileBox;
    const plate=materials.plate(material.value);
    const art='<image data-plate data-hide="'+material.value+'" data-surface="profile" href="'+plate+'" x="110" y="186" width="720" height="460"/>';
    const photo='<image href="assets/soho-black.webp" width="900" height="766"/>';
    // A clip alone cannot straighten an already tapered photograph. Extend
    // its stack by pivoting the rear texture at the welt. Blend it back into
    // the original before the heel breast so only the back edge moves.
    const slope={straight:0,slight:.115,tapered:.22}[s.heel];
    const pivot=by+5, shear=slope-nativeSlope;
    const stackPhoto=photo;
    const extension=`<g mask="url(#${id}-rear)"><g transform="matrix(1 0 ${shear} 1 ${-pivot*shear} 0)">${stackPhoto}</g></g>`;
    const renderedHeel=extension.replace(stackPhoto,art);
    const [light,mid,dark]=get("edge",s).edge;
    const finish=s.edge!==catalogue[base].edge;
    const heelClip=`M0 0H910V800H0V${bottom+8}H${rear+slope*(bottom+8-pivot)}L${rear} ${pivot}H0Z`;
    const band=cut.seam+"h108V780H0V"+(by-1)+"Z";
    return `<svg viewBox="${box.join(" ")}" role="img" aria-label="${material.title}, ${value("edge",s)}, ${value("heel",s)}${section?", cutaway, "+value("lining",s)+", "+value("sock",s)+(view==="trees"?", lasted shoe tree":""):""}">
      <defs>
        <linearGradient id="${id}-blend">
          <stop offset=".45" stop-color="white"/><stop offset="1" stop-color="white" stop-opacity="0"/>
        </linearGradient>
        <mask id="${id}-rear" maskUnits="userSpaceOnUse" x="${rear-2}" y="${pivot}" width="56" height="${bottom+8-pivot}">
          <rect x="${rear-2}" y="${pivot}" width="56" height="${bottom+8-pivot}" fill="url(#${id}-blend)"/>
        </mask>
        <clipPath id="${id}-pitch"><path d="${heelClip}"/></clipPath>
        <clipPath id="${id}-band"><path d="${band}"/></clipPath>
        <linearGradient id="${id}-finish" x2="0.08" y2="1">
          <stop stop-color="${light}"/><stop offset=".24" stop-color="${mid}"/><stop offset=".84" stop-color="${dark}"/><stop offset="1" stop-color="${mid}"/>
        </linearGradient>
        <mask id="${id}-outline" mask-type="alpha" maskUnits="userSpaceOnUse" x="0" y="0" width="900" height="766">
          ${extension}${stackPhoto}
        </mask>
      </defs>
      <g class="lit-study" data-profile="${material.value}" ${materials.attributes(material)} data-frame="${cut.frame.join(' ')}" transform="${section?`scale(${600/w} ${372/h}) translate(${-x} ${-y})`:''}">
      <g id="${id}-light-source" data-light-source><g clip-path="url(#${id}-pitch)">${art}${renderedHeel}<g data-accessories>
        ${finish?`<g clip-path="url(#${id}-band)" mask="url(#${id}-outline)">
          <path d="${band}" fill="url(#${id}-finish)" opacity=".84"/>
          <path d="${cut.seam}" fill="none" stroke="#190f08" stroke-width="5" opacity=".77"/>
          <path d="${cut.seam}" transform="translate(0 5)" fill="none" stroke="${light}" stroke-width="1.6" opacity=".65"/>
          <path d="${cut.seam}" transform="translate(0 2.5)" fill="none" stroke="#f7d7a0" stroke-dasharray="1.4 2.2" stroke-width="1.2" opacity=".61"/>
          <path d="${cut.seam}" transform="translate(0 18)" fill="none" stroke="${dark}" stroke-width="1.2" opacity=".45"/>
          <path d="M${bx+106} ${by+34}l84 10v44h-80Z" fill="#1b1511" opacity=".61"/>
          <path d="M${bx} ${bottom-10}q52 9 120 8l75 -13v25h-195Z" fill="#211e1c" opacity=".75"/>
          ${[18,25,32,39,46].map(i=>'<path d="M'+bx+' '+(by+i)+'q45 7 113 8" stroke="'+light+'" opacity=".26" fill="none"/>').join("")}
        </g>`:""}
        ${rubberProfile(s,id,cut.frame,by,extension+stackPhoto)}</g>
      </g>
      ${section?`<g data-accessories>${bootSection(s,id,cut.frame,view==="trees")}</g>`:""}
      </g></g>
    </svg>`;
  }
  const profile=(s,id)=>'<div class="shoe">'+detail(s,id,"profile")+'</div>';

  // Pair edits stay in two independent drafts until the customer chooses one.
  const dialog=find("#duo"), stage=find("#reveal"), slider=find("#reveal input");
  const storageKey=mode==="soles"?"soho.lustre.soleStudy":"soho.lustre.comparison";
  let macro=false;
  const names={upper:"Leather",lining:"Lining",last:"Last",sole:"Sole",waist:"Waist",edge:"Edge",heel:"Heel",extras:"Extras"};
  const letter=i=>i===0?"A":"B";
  let drafts, source, side=1, part="upper", page="edit", history=[[],[]], sources=[];
  let suspended=null;
  const valid=s=>s&&workshop.canBuild(s)&&fields.every(k=>get(k,s)||s[k]===stock[k])&&typeof s.trees==="boolean"&&typeof s.plate==="boolean";
  function remember(){
    if(suspended)return;
    try {localStorage.setItem(storageKey,JSON.stringify({drafts,source,side,part,cut:slider.value}));}catch{}
  }
  function restore(){
    try{
      const d=JSON.parse(localStorage.getItem(storageKey));
      if(!d||!Array.isArray(d.drafts)||d.drafts.length!==2||!d.drafts.every(valid)||!valid(d.source))return;
      drafts=d.drafts;
      // The product page may have reset to its house pair on reload.
      // Restoring a comparison must never replace either stored draft.
      source=pair;
      side=d.side===0?0:1;
      part=Object.hasOwn(names,d.part)?d.part:"upper";
      slider.value=d.cut;
    }catch{}
  }
  function decorate(){
    find('[data-act=comparePair]').textContent="Compare Pairs";
    if(pair.origin&&!active&&pair.upper===pair.origin.upper){
      const mods=["edge","heel","lining","sock","sole"].filter(k=>pair[k]!==pair.origin[k]);
      if(mods.length)find("#story").textContent=mods.map(k=>value(k,pair)+(k==="lining"?" lining":"")).join(" · ")+". Finishes shown as a study.";
    }
  }
  function comparisonStart(other,previous){
    if(other)return line(pair)==="rtw"&&!previous&&line(other)!=="rtw"?[pair,other]:[other,pair];
    if(pair.origin)return [pair.origin,pair];
    const custom=undoStack.findLast(entry=>line(entry.pair)!=="rtw")?.pair||saved.find(s=>line(s)!=="rtw");
    return [pair,custom||housePair(pair.upper==="black"?"tobacco":"black")];
  }
  function open(other,previous=false){
    if(studioSheet.current()===panel)studioSheet.back();
    leatherBook.setOpen("duo",false);
    // An explicit comparison always uses its named starting pairs. Regular
    // reopening keeps both drafts and follows edits to the product page.
    if(!drafts)restore();
    if(drafts&&other){
      // Named comparisons (saved pairs and service previews) are temporary.
      suspended={drafts,source,side,part,history,accessory,cut:slider.value};
    }
    if(!drafts||other){
      accessory="";
      drafts=comparisonStart(other,previous);
      side=1;history=[[],[]];
      // A first look is a whole boot. Explicit slider studies and restored
      // comparisons retain their own divider positions.
      slider.value=previous?50:same(pair,drafts[0])?100:0;
      part=previous?Object.keys(names).find(k=>drafts[0][k]!==drafts[1][k])||(drafts[0].sock!==drafts[1].sock?"lining":"extras"):"upper";
      if(previous&&Object.hasOwn(names,active))part=active;
    }else if(!same(source,pair)){
      const match=drafts.findIndex(s=>same(s,pair));
      if(match!==-1)side=match;
      else {
        // Keep two intentionally edited designs intact. A new product-page
        // configuration is also reachable through Load Pair → Current SoHo.
        const slot=drafts.findIndex(s=>same(s,source));
        if(slot!==-1){
          const isNewCustom=pair.origin&&same(source,pair.origin);
          side=isNewCustom?1-slot:slot;
          history[side].push(drafts[side]);
          drafts[side]=pair;
        }
      }
    }
    source=pair;
    page=previous?"diff":"study";
    paint(true);
    studioSheet.open(dialog);
    find("#duo-title").focus({preventScroll:true});
    if(part!=="lining")revealChoice();
    remember();
  }

  function reveal(amount,button=false){
    preview.compare(stage,stage.children,+slider.value,+amount,button);
    slider.value=amount;
    const x=+slider.value;
    stage.style.setProperty("--divide",x+"%");
    stage.dataset.whole=String(x===0||x===100);
    const selected=x===0?0:x===100?100:50;
    all('[data-see]').forEach(b=>b.setAttribute('aria-pressed',String(!stage.classList.contains('together') && +b.dataset.see===selected)));
    if(part==="upper" && drafts && !macro){
      const [a,b]=drafts.map(evidenceFor);
      const both=stage.classList.contains('together') || selected===50;
      const text=both?(a===b?a:'A · '+a+' / B · '+b):selected===100?a:b;
      const label=find('#duo-note');
      if(label.textContent!==text)label.textContent=text;
    }
    slider.setAttribute("aria-valuetext","Pair A "+x+"%, Pair B "+(100-x)+"%");
  }
  function together(on){
    stage.classList.toggle('together',on);
    slider.disabled=on;
    find('#together').setAttribute('aria-pressed',String(on));
    reveal(slider.value);
  }
  const wide=matchMedia('(min-width: 901px)');
  wide.addEventListener('change',()=>{if(!wide.matches)together(false)});
  find('#together').onclick=()=>together(!stage.classList.contains('together'));
  slider.oninput=()=>reveal(slider.value);
  slider.onchange=remember;
  // Match the visible divider to the pointer, including at the two edges.
  function track(e){
    const rect=stage.getBoundingClientRect();
    reveal(Math.max(0,Math.min(100,Math.round(100*(e.clientX-rect.left)/rect.width))));
  }
  slider.onpointerdown=e=>{
    if(!e.isPrimary||e.button!==0)return;
    e.preventDefault();slider.focus({preventScroll:true});
    slider.setPointerCapture(e.pointerId);track(e);
  };
  slider.onpointermove=e=>{if(slider.hasPointerCapture(e.pointerId))track(e)};
  slider.onpointerup=e=>{
    if(slider.hasPointerCapture(e.pointerId)){track(e);slider.releasePointerCapture(e.pointerId);remember();}
  };
  slider.onpointercancel=remember;

  // Both sides use the same camera. An empty tree slot reveals the
  // sock liner, so sliding between pairs never swaps profile for outsole.
  let accessory="";
  function accessoryView(pairs,focus){
    return pairs.some(s=>s.trees) && (focus!=="plate" || !pairs.some(s=>s.plate))?"interior":"sole";
  }
  function picture(s,id,k){
    if(k==="last")return toeDrawing(id,s.last,topLayer(s));
    if(k==="interior")return detail(s,id,s.trees?"trees":"lining");
    if(k==="plate")return soleDrawing({...s,plate:canPlate(s)},id,"plate");
    if(["sole","waist","waistTile"].includes(k))return soleDrawing(s,id,k);
    return detail(s,id,k);
  }
  function miniature(s,id){
    const sideView=s.trees?"trees":s.lining||s.sock!==stock.sock?"lining":"upper";
    const under=s.plate||s.waist||s.sole!==stock.sole;
    return '<span class="pair-mini">'+picture(s,id,sideView)+(under?picture(s,id+"-under","sole"):"")+'</span>';
  }
  function caption(s){
    if(part==="lining")return (s.lining?value("lining",s):"House")+" · "+(s.sock==="half"?"Half":"Full");
    if(part==="extras")return [s.plate&&"Toe plate",s.trees&&"Shoe trees"].filter(Boolean).join(" + ")||"No extras";
    return value(part,s);
  }
  const rendered=[];
  function draw(){
    const labels=[...stage.querySelectorAll(".reveal-layer")];
    const camera=part==="extras"?accessoryView(drafts,accessory):part;
    const canZoom=part==="upper"&&drafts.every(s=>topLayer(s).swatch);
    const zoom=find("#duo-macro");
    zoom.hidden=!canZoom;
    if(!canZoom)macro=false;
    find('#duo-clock').hidden=macro;
    stage.closest('.duo-studio').classList.toggle('samples',macro);
    zoom.textContent=macro?"Compare Boots":"Compare Swatches";
    zoom.setAttribute("aria-pressed",String(macro));
    drafts.forEach((s,i)=>{
      // Drafts are replaced on edit. Reuse the unchanged side's SVG and filters.
      const previous=rendered[i];
      if(previous?.draft===s&&previous.camera===camera&&previous.part===part&&previous.macro===macro)return;
      const text=caption(s);
      if(macro)preview.swap(labels[i],'sample-'+s.upper,()=>'<img class="hide-macro" alt="'+leatherBook.label(topLayer(s))+'" src="'+topLayer(s).swatch+'">','sample');
      else preview.show(labels[i],s,id=>picture(s,id,camera),part==='upper'?'profile':camera);
      rendered[i]={draft:s,part,camera,macro};
      const button=find('[data-see="'+(i?0:100)+'"]');
      button.querySelector("span").textContent=text;
      button.title=text;
      button.setAttribute("aria-label","Show all of Pair "+letter(i)+", "+text);
    });
    stage.dataset.view=part;
    const note={
      upper:[...new Set(drafts.map(evidenceFor))].join(" · "),
      lining:drafts.some(s=>!s.lining)?"House lining shown in natural for illustration.":"Lining and sock liner illustration.",
      sole:"Outsole illustration.",waist:"Waist and outsole illustration.",last:"Toe shape illustration.",
      edge:"Edge colour study.",heel:"Heel profile study.",extras:camera==="interior"?"Shoe tree cutaway. See Sole for toe plates.":"Toe plates shown on the sole."
    };
    find("#duo-note").classList.toggle("sample",macro);
    find("#duo-note").textContent=macro?"Yearn leather samples":note[part];
    reveal(slider.value);
  }
  function sideInfo(){
    const deciding=page==="diff", studying=page==="study";
    dialog.classList.toggle("studying",studying);
    find("#duo-overview").hidden=studying;
    find("#duo-title").classList.toggle("visually-hidden",!studying);
    find("#duo-actions").hidden=!studying;
    find("#duo-scroll").hidden=studying;
    find("#duo-foot").hidden=deciding||studying;
    find("#duo-decision").hidden=!deciding;
    dialog.classList.toggle("deciding",deciding);
    all("#duo-sides [data-side]").forEach((button,i)=>{
      const s=drafts[i];
      if(studying||deciding)button.removeAttribute("aria-pressed");
      else button.setAttribute("aria-pressed",String(i===side));
      button.innerHTML='<span class="duo-edit">Edit Pair '+letter(i)+'</span><span class="duo-line">'+services[line(s)]+'</span><span class="duo-amount">'+cost(s)+' USD</span>';
      const card=button.parentElement;
      card.querySelector(".duo-summary")?.remove();
      if(studying){
        const summary=document.createElement("div");
        summary.className="duo-summary";
        summary.innerHTML='<span class="duo-whole" aria-hidden="true">'+picture(s,"overview-"+i,"upper")+'</span>';
        summary.append(button.querySelector(".duo-line"),button.querySelector(".duo-amount"));
        card.prepend(summary);
      }
      button.nextElementSibling.innerHTML=commitment.timing(line(s),i?"b":"a")+(linerRequest(s)?" · Liner on enquiry":"");
    });
    find("#duo-undo").disabled=!history[side].length;
    const isSaved=saved.some(s=>same(s,drafts[side]));
    find("#duo-save").textContent=isSaved?"Saved ✓":"Save "+letter(side);
    find("#duo-save").disabled=isSaved;
    find("#duo-use").innerHTML='Use Pair '+letter(side)+' <span aria-hidden="true">→</span>';
    find("#duo-diff").setAttribute("aria-pressed",String(page==="diff"));
    find("#duo-diff").textContent=page==="diff"?"Edit Pairs":"Differences";
    find("#duo-load").textContent=page==="load"?"Back":"Load Pair";
  }
  function menu(){
    find("#duo-parts").innerHTML=Object.entries(names).map(([k,name])=>'<button data-detail="'+k+'" aria-pressed="'+(k===part)+'">'+name+'</button>').join("");
  }
  const delta=(a,b)=>price(a)===price(b)?"":(price(b)>price(a)?"+":"−")+"$"+Math.abs(price(b)-price(a));
  function picks(s){
    let choices;
    if(part==="extras"){
      choices=[{key:"plate",value:!s.plate,title:"Triumph toe plate"},{key:"trees",value:!s.trees,title:"Lasted shoe trees"}];
    }else{
      choices=workshop.finishOptions(part,s,parts[part][1].slice());
      if(["lining","waist"].includes(part))choices.unshift({value:"",title:value(part,stock)});
    }
    const html=choices.map((o,n)=>{
      const key=o.key||part;
      const current=o.key?s[key]:s[key]===o.value;
      const next=nextPair(key,o.value,s);
      const disabled=key==="plate"&&!canPlate(s);
      const art=picture(o.key?s:next,"pick-"+n,key==="heel"?"heelTile":key==="waist"?"waistTile":key);
      const lineChange=line(s)!==line(next)?services[line(next)]:"";
      const info=disabled?"Leather or JR only":current&&!o.key?"Selected":[lineChange,delta(s,next)||(lineChange?"Same price":""),s.plate&&!next.plate&&key==="sole"?"Removes toe plate":"",o.key?(current?"Remove":"Add"):""].filter(Boolean).join(" · ");
      return '<button data-choice="'+key+'" data-val="'+o.value+'" aria-pressed="'+current+'" '+(disabled?'disabled':'')+'><span class="duo-art">'+art+'</span><strong>'+o.title+'</strong><small>'+info+'</small></button>';
    }).join("");
    const extra=part==="sole"&&s.plate?"Rubber soles replace the toe plate.":part==="last"&&s.last==="y03"?"We make Y03 in F only and recommend half a size up.":part==="last"&&s.last==="y10"?"We designed Y10 for loafers. We’ll need to check whether it suits this boot.":part==="lining"?"Natural illustrates the house lining.":"";
    return (part==="lining"?linerChoices(s,true):"")+'<div class="duo-options" data-options="'+part+'">'+html+'</div>'+workshop.finishNote(part,s,true)+(extra?'<p>'+extra+'</p>':"");
  }
  function differences(){
    const specs=(s,side)=>[["Service",services[line(s)]],["Price",cost(s)+(patinaRequest(s)?" · Patina on enquiry":"")],["Lead time",terms(s).split(" · ")[0]],["Returns",line(s)==="rtw"?"14-day returns":commitment.link(side)],...rows(s),["Outsole stitching",workshop.spi(s)]];
    const right=specs(drafts[1],"b");
    const rowsHtml=specs(drafts[0],"a").map(([k,v],i)=>{
      if(i>=4&&v===right[i][1])return "";
      const key=fields[i-4]==="sock"?"lining":fields[i-4]||"extras";
      const label=i<4||k==='Outsole stitching'?k:'<button data-detail="'+key+'">'+k+' <span class="diagonal-arrow" aria-hidden="true"></span></button>';
      return '<tr><th scope="row">'+label+'</th><td>'+v+'</td><td>'+right[i][1]+'</td></tr>';
    }).join("");
    const diff=delta(...drafts);
    const title=same(...drafts)?"Identical pairs":drafts.some(patinaRequest)?"Patina price on enquiry":diff?"Pair B  "+diff+" USD":drafts.some(linerRequest)?"Liner price on enquiry":"Same starting price";
    return decision.summary(drafts)+'<h3>'+title+'</h3><table><thead><tr><th></th><th>Pair A</th><th>Pair B</th></tr></thead><tbody>'+rowsHtml+'</tbody></table><p>Custom prices are estimates. We confirm the final price in your quote.</p>'+concierge.tools('comparison');
  }
  function loadList(){
    sources=[];
    const add=(name,s)=>{if(s&&valid(s)&&!sources.some(o=>same(o.s,s)))sources.push({name,s})};
    add("Copy Pair "+letter(1-side),drafts[1-side]);
    add("Current SoHo",pair);
    if(suspended)suspended.drafts.forEach((s,i)=>add("Draft "+letter(i),s));
    add("Original Pair",drafts[side].origin);
    add("Made to Order",drafts[side].previousMto);
    add("Before This Change",pending());
    saved.forEach((s,i)=>add("Saved Pair "+(i+1),s));
    Object.keys(catalogue).forEach(k=>add("House Spec",housePair(k)));
    return '<h3>Start pair '+letter(side)+' from</h3>'+sources.map(({name,s},i)=>'<button class="duo-source" data-source="'+i+'">'+miniature(s,"source-"+i)+'<span><strong>'+name+' · '+value("upper",s)+'</strong><small>'+[value("edge",s),value("heel",s),s.lining&&value("lining",s)+" lining",value("sole",s),s.waist&&value("waist",s),s.plate&&"Toe plate",s.trees&&"Shoe trees",cost(s)].filter(Boolean).join(" · ")+'</small></span></button>').join("");
  }
  function paintLeathers(){
    const root=find("#duo-picks");
    root.innerHTML=leatherBook.shelf(drafts[side],"duo");
    find("#duo-scroll").scrollTop=0;
    leatherBook.bind(root,"duo",paintLeathers);
  }
  // Scroll only the options pane. Keep the comparison and price in place.
  function revealChoice(){
    const pane=find("#duo-scroll");
    const selected=pane.querySelector('.duo-options [aria-pressed="true"]');
    if(!selected || studioSheet.current()!==dialog)return;
    const bounds=pane.getBoundingClientRect(), tile=selected.getBoundingClientRect();
    if(tile.top<bounds.top || tile.bottom>bounds.bottom)
      pane.scrollTop+=tile.top-bounds.top-Math.max(0,(pane.clientHeight-tile.height)/2);
  }
  function paint(reset=false){
    const scroll=find("#duo-scroll"),top=scroll.scrollTop;
    sideInfo();draw();menu();
    preview.ribbon(find('#duo-picks'),[page,part,side,drafts[side].upper].join('/'));
    find("#duo-parts").hidden=page!=="edit";
    if(page==="study"){
      find("#duo-picks").replaceChildren();
      return;
    }
    if(page==="edit"&&part==="upper")return paintLeathers();
    find("#duo-picks").innerHTML=page==="edit"?picks(drafts[side]):page==="diff"?differences():loadList();
    scroll.scrollTop=reset?0:top;
    if(reset&&part!=="lining")revealChoice();
  }
  // Editing, switching sides and undoing must preserve the chosen split.
  function change(next){
    if(!workshop.canBuild(next)||same(next,drafts[side]))return;
    history[side].push(drafts[side]);
    drafts[side]=next;
  }
  function applyDraft(index){
      side=index;
      const selected=drafts[side];
      studioSheet.back();
      if(pending()&&same(pending(),selected))resolvePreview(false);
      else update(selected);
      source=pair;remember();edit("");return;
  }
  dialog.addEventListener("click",e=>{
    const b=e.target.closest('button');
    if(!b||b.matches(".dismiss"))return;
    const d=b.dataset;
    if(d.terms){
      e.stopPropagation();
      commitment.open(b,drafts[d.terms==="a"?0:1]);
      return;
    }
    if(d.request){workshop.open(d.request,drafts[side],b);e.stopPropagation();return;}
    if(d.export){concierge.deliver(b,concierge.comparison(drafts));return;}
    if(d.priorities!==undefined){
      advice.open("compare",()=>paint(true),null,b);return;
    }
    if(d.pickPair!==undefined){
      applyDraft(Number(d.pickPair));return;
    }
    if(b.id==="duo-overview"){
      leatherBook.setOpen("duo",false);
      page="study";paint(true);remember();
      find("#duo-title").focus({preventScroll:true});
      return;
    }
    if(b.id==="together")return;
    if(b.id==="duo-macro"){macro=!macro;draw();return;}
    if(d.book||d.filterHide)return;
    if(d.side!==undefined||d.detail||d.choice||b.id==="duo-load"||b.id==="duo-diff")leatherBook.setOpen("duo",false);
    let reset=true;
    if(d.see!==undefined){together(false);reveal(d.see,true);remember();return;}
    if(d.side!==undefined){
      side=Number(d.side);
      if(page==="study"&&stage.dataset.whole==="true"&&!stage.classList.contains("together"))slider.value=side===0?100:0;
      page="edit";
    }else if(d.detail){
      if(d.detail==="extras"&&part!=="extras")accessory="";
      part=d.detail;page="edit";
    }else if(d.choice){
      const v=d.val==="true"?true:d.val==="false"?false:d.val;
      const s=drafts[side];
      if(part==="extras")accessory=d.choice;
      change(trace(s,nextPair(d.choice,v,s)));reset=d.choice==="upper"||d.choice==="sock";
    }else if(d.source!==undefined){
      change(sources[+d.source].s);part="upper";page="edit";
    }else if(b.id==="duo-diff")page=page==="diff"?"edit":"diff";
    else if(b.id==="duo-load")page=page==="load"?"edit":"load";
    else if(b.id==="duo-save"){
      saved.unshift(drafts[side]);storePairs();sideInfo();return;
    }else if(b.id==="duo-undo"){
      if(history[side].length){
        drafts[side]=history[side].pop();
      }
      page="edit";reset=false;
    }else if(b.id==="duo-use"){
      applyDraft(side);return;
    }else return;
    paint(reset);remember();
    if(d.choice||d.detail){
      const focus=d.choice==="upper"?find("#duo-picks .hide-trigger"):d.choice?find('#duo-picks [data-choice="'+d.choice+'"][data-val="'+d.val+'"]')||find('#duo-picks [data-choice="'+d.choice+'"]'):find('#duo-parts [data-detail="'+part+'"]');
      focus?.focus({preventScroll:true});
    }
  });
  dialog.addEventListener("sheetcancel",e=>{
    if(!leatherBook.opened.has("duo"))return;
    e.preventDefault();leatherBook.setOpen("duo",false);paint(true);
    find("#duo-picks .hide-trigger")?.focus();
  });
  dialog.addEventListener("sheetleave",()=>{
    leatherBook.setOpen("duo",false);
    if(suspended){
      ({drafts,source,side,part,history,accessory}=suspended);
      slider.value=suspended.cut;
      suspended=null;
      source=pair;
    }
    remember();
  });
  function start(){
    if(mode==="soles"){
      drafts=["vibram","topy"].map(sole=>trace(pair,nextPair("sole",sole,pair)));
      source=pair;part="sole";open();return;
    }
    if(mode==="example"||mode==="slider"){
      restore();
      if(drafts)open();
      else {
        const sample=trace(stock,{...stock,upper:"oxblood",edge:"brown",heel:"tapered",lining:"burgundy"});
        drafts=[pair,sample];source=pair;slider.value=mode==="slider"?50:100;open();
      }
    }
  }
  return {start,open,detail,profile,picture,miniature,accessoryView,trace,decorate};
})();
