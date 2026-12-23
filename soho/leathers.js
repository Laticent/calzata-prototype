// Yearn's published swatches, in the order shown within each leather family.
// The House Spec tobacco and black photographs also have corresponding named swatches.
const leatherBook=(()=>{
  const annonay="Tannerie d’Annonay", zonta="Conceria Zonta";
  const families={
    plain:["Black","Tan","Burgundy","Mocha Brown","Navy"],
    suede:["Black","Navy","Tobacco","Polo Brown","Chocolate","Fox","Mink","Dark Brown","Bottle Green"],
    museum:["Golden Brown","Pewter","Dark Brown","Cherry","Chestnut","Steel","Plum","Parisian","Navy"],
    grain:["Dark Brown","Black","Black","Mid Brown","Dark Brown","Tan Brown","Light Brown","Cognac","Dark Brown"]
  };
  const articles=materials.grains;
  const png=["plain5","suede8","suede9","museum3","museum9"];
  const featured=finishes.slice(0,4).map(o=>({...o}));
  const extras=[];
  for(const [family,colours] of Object.entries(families)){
    colours.forEach((colour,i)=>{
      const key=family+(i+1);
      const tannery=family==="grain"?(i<2?annonay:""):family==="plain"&&i<3?annonay:zonta;
      const article=family==="plain"?(i<3?"Vocalou":"Plain Calf"):family==="grain"?articles[i]:family==="museum"?"Museum Calf":key==="suede3"?"Castorino":"Suede";
      const title=colour+" "+(family==="grain"?article:family==="plain"?"Calf":family==="museum"?"Museum":"Suede");
      const material={family,tannery,article,colour,position:i,swatch:"assets/leathers/"+key+(png.includes(key)?".png":".jpg")};
      const existing={plain1:2,suede3:0}[key];
      if(existing!==undefined)Object.assign(featured[existing],material);
      else extras.push({...material,title,value:key});
    });
  }
  Object.assign(featured[1],{family:"suede",tannery:zonta,article:"Suede",colour:"Brown"});
  Object.assign(featured[3],{family:"museum",tannery:zonta,article:"Museum Calf",colour:"Brown"});
  const patina=patinas.map(o=>({...o,family:"patina",article:"Hand patina",colour:o.title,tannery:""}));
  const all=[...featured,...patina,...extras];
  const groups=[annonay,zonta,"Tannery on enquiry","Patina service"];
  const articleNames={Vocalou:"Vocalou calf",Castorino:"Castorino suede",G02:"G02 grain",G05:"G05 grain"};
  const articleName=o=>articleNames[o.article]||o.article;
  const sortOrder=["plain","suede","museum","grain","patina"];
  const group=o=>o.tannery||(o.family==="patina"?"Patina service":"Tannery on enquiry");
  const describe=o=>[o.tannery,o.article,o.request?'On enquiry':''].filter(Boolean).join(" · ");
  const label=o=>[o.title,o.tannery,o.request?"On enquiry":"",o.title.endsWith(o.article)?"":o.article].filter(Boolean).join(" · ");
  function sample(o){
    if(o.swatch)return '<img class="hide-sample" alt="" src="'+o.swatch+'">';
    if(o.palette)return '<img class="hide-sample" alt="" src="assets/patinas/'+o.value+'-sample.webp">';
    return '<img class="house-sample" alt="" src="assets/'+o.image+'">';
  }
  // Every instance owns its open state. Browsing a group leaves the boot alone.
  const opened=new Map();
  let shade='';
  const colourGroups={
    Black:/black/i, Brown:/brown|walnut|umber|tobacco|chocolate|mink|cognac|chestnut|fox|tan/i,
    Blue:/blue|navy/i, Red:/cherry|plum|burgundy|oxblood|parisian/i,
    Green:/olive|green/i, Grey:/pewter|steel|silver|graphite/i, Purple:/violet|aubergine/i
  };
  const matches=(o,f)=> (o.swatch||o.palette) && (f==="all"||o.family===f);
  function setOpen(id,flag,filter="all"){
    opened.clear();
    shade='';
    if(flag)opened.set(id,filter);
  }
  function shelf(s,id){
    const current=all.find(o=>o.value===s.upper);
    const expanded=opened.has(id),filter=opened.get(id)||"all";
    const custom=!catalogue[current.value];
    const action=o=>id==="duo"?'data-choice="upper" data-val="'+o.value+'"':'data-key="upper" data-value="'+o.value+'"';
    const selector=o=>action(o)+' aria-pressed="'+(s.upper===o.value)+'"';
    const rtw=featured.map(o=>{
      const details=[o.title,describe(o),services[line(nextPair("upper",o.value,s))]].join(" · ");
      const chip=o.swatch?sample(o):'<span class="sample-crop" style="background-image:url(assets/'+o.image+')"></span>';
      return '<button '+selector(o)+' title="'+details+'" aria-label="'+details+'">'+chip+'</button>';
    }).join("");
    const showDetails=custom&&id!=="main";
    const title=showDetails?current.colour:"Leather & Patina";
    const subtitle=showDetails?current.article:(line(s)==="artisanal"?"Artisanal":"Made to Order");
    const control='<div class="hide-bar"><div class="house-stock"><span>House Leathers</span><div>'+rtw+'</div></div>'+
     '<button class="hide-trigger" data-book="'+id+'" aria-controls="'+id+'-leathers" aria-expanded="'+expanded+'">'+(id==="main"?'<span class="sample-space" aria-hidden="true"></span>':custom?sample(current):"")+'<span><small>'+subtitle+'</small><strong>'+title+'</strong></span><i aria-hidden="true"></i></button></div>';
    let body="";
    if(expanded){
      const filters={all:"All",plain:"Plain calf",suede:"Suede",museum:"Museum",grain:"Grain",patina:"Patina"};
      body='<div class="hide-filters">'+Object.entries(filters).map(([k,v])=>'<button data-filter-hide="'+k+'" aria-pressed="'+(k===filter)+'">'+v+'</button>').join("")+'</div>';
      const shades=Object.keys(colourGroups).filter(key=>all.some(o=>matches(o,filter)&&colourGroups[key].test(o.colour)));
      body+='<div class="hide-end shade-row"><select aria-label="Filter by colour"><option value="">All colours</option>'+shades.map(key=>'<option '+(key===shade?'selected':'')+'>'+key+'</option>').join('')+'</select><button type="button" class="text-link" data-request="leather">Enquire About Another Leather</button></div>';
      for(const name of groups){
        const items=all.filter(o=>matches(o,filter)&&group(o)===name&&(!shade||colourGroups[shade].test(o.colour))).sort((a,b)=>sortOrder.indexOf(a.family)-sortOrder.indexOf(b.family)||a.position-b.position);
        if(!items.length)continue;
        const byArticle=new Map();
        for(const o of items){
          if(!byArticle.has(o.article))byArticle.set(o.article,[]);
          byArticle.get(o.article).push(o);
        }
        body+='<section class="hide-group"><h4>'+name+'</h4><div class="hide-articles">';
        for(const [article,colours] of byArticle){
          body+='<section class="hide-article"><h5>'+(articleNames[article]||article)+'</h5><div>'+colours.map(o=>{
            const nextService=line(nextPair("upper",o.value,s));
            const service=nextService!==line(s)?services[nextService]:"";
            return '<button '+selector(o)+' aria-label="'+label(o)+(service?" · "+service:"")+'">'+sample(o)+'<span><strong>'+o.colour+'</strong>'+(o.request?'<small>On enquiry</small>':nextService==='rtw'?'<small>House Spec</small>':'')+'</span></button>';
          }).join("")+'</div></section>';
        }
        body+='</div></section>';
      }
      body+='<div class="hide-end">Colours are illustrative. We confirm the price in your quote.</div>';
    }
    const info=id==="editor"&&!expanded?'<p class="leather-origin">'+[current.colour,articleName(current),current.tannery||(current.palette?'Patina service':'Tannery on enquiry')].join(' · ')+'</p>':id==="duo"&&!expanded?
      '<div class="sample-info">'+sample(current)+'<div><small>'+describe(current)+'</small><strong>'+current.colour+'</strong><small>'+
      (current.palette?"Hand patina colour study":current.swatch?"Yearn leather swatch":"SoHo product photograph")+'</small></div></div>':"";
    const pop='<div class="hide-pop" id="'+id+'-leathers" '+(expanded?"":"hidden")+'>'+body+'</div>';
    const panel=id==='main'&&expanded?
      '<div class="material-sheet" role="region" aria-label="Leather and patina"><div class="material-heading">Leather &amp; Patina<button type="button" aria-label="Close leather selection">×</button></div>'+pop+'</div>':pop;
    return '<div class="hide-library" data-shelf="'+id+'">'+control+panel+info+'</div>';
  }
  // The comparison uses its own scrolling pane. Keep the page and boot still
  // while placing the selection below the pinned filter and article headings.
  function revealSelection(pop){
    if(pop.id==='editor-leathers' && catalogue[pair.upper])return;
    const selected=pop.querySelector('.hide-article button[aria-pressed="true"]');
    if(!selected)return;
    const pane=pop.closest("#duo-scroll,.edit-scroll")||pop;
    const inset=pane.matches(".edit-scroll")?48:parseFloat(getComputedStyle(pane).scrollPaddingTop)||0;
    const row=selected.getBoundingClientRect();
    const top=pane.getBoundingClientRect().top+pane.clientTop+inset;
    const space=pane.clientHeight-inset-row.height;
    if(row.top>=top&&row.top<=top+space)return;
    // Include preceding colours from this article where they fit. Snap to a
    // row boundary so the sticky heading doesn't cut through a swatch.
    const firstVisible=row.top-Math.max(0,space/2);
    const rows=Array.from(selected.parentElement.children,b=>b.getBoundingClientRect().top);
    const start=rows.find(y=>y>=firstVisible);
    pane.scrollTop+=start-top;
  }
  const warming=new Map();
  function warmChoices(pop,id){
    warming.get(id)?.disconnect();
    warming.delete(id);
    if(pop.hidden||!window.IntersectionObserver||navigator.connection?.saveData)return;
    const observer=new IntersectionObserver(entries=>{
      for(const entry of entries)if(entry.isIntersecting){
        const btn=entry.target;
        observer.unobserve(btn);
        materials.prepare(btn.dataset.value||btn.dataset.val);
      }
    });
    warming.set(id,observer);
    pop.querySelectorAll('[data-value],[data-val]').forEach(b=>{
      const key=b.dataset.value||b.dataset.val;
      if(all.some(o=>o.value===key))observer.observe(b);
    });
  }
  function bind(root,id,redraw){
    const trigger=root.querySelector(".hide-trigger");
    const pop=root.querySelector(".hide-pop");
    // Only the swatch list scrolls. Opening it should never move the product.
    const sheet=root.querySelector('.material-sheet');
    if(sheet){
      const bounds=trigger.getBoundingClientRect();
      const above=bounds.top-18,below=innerHeight-bounds.bottom-18;
      sheet.classList.toggle('below',below>above);
      sheet.style.setProperty('--room',Math.max(180,above,below)+'px');
      sheet.querySelector('button').onclick=()=>trigger.click();
    }
    if(id==="editor" && !pop.hidden) {
      const pane=root.closest('.edit-scroll');
      pane.scrollTop=opened.get(id)==='all'&&!shade?0:pop.offsetTop;
    }
    if(!pop.hidden && (id!=='editor'||(opened.get(id)==='all'&&!shade)))revealSelection(pop);
    warmChoices(pop,id);
    trigger.onclick=()=>{
      const show=!opened.has(id);
      setOpen(id,show);
      redraw();
      root.querySelector(".hide-trigger")?.focus({preventScroll:true});
    };
    const colours=pop.querySelector('.shade-row select');
    if(colours)colours.onchange=()=>{
      shade=colours.value;
      redraw();
      root.querySelector('.shade-row select').focus({preventScroll:true});
    };
    pop.querySelectorAll("[data-filter-hide]").forEach(b=>b.onclick=()=>{
      setOpen(id,true,b.dataset.filterHide);redraw();
      root.querySelector('[data-filter-hide="'+b.dataset.filterHide+'"]')?.focus({preventScroll:true});
    });
  }
  return {all,articleName,label,bind,shelf,setOpen,opened,sample};
})();
