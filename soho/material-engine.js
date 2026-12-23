// Article-level visual estimates, shared by all colours and views. span is
// the width of one swatch on a 720-unit SoHo reference, never millimetres.
// The surface builder consumes this same table, without shipping Sharp to buyers.
const materials = (() => {
  function profile(span, exponent, reflection, toeShine, quarterShine, shoulder, grain=1, toeGrain=grain) {
    return Object.freeze({span, exponent, reflection, toeShine, quarterShine, shoulder, grain, toeGrain, source:'estimated'});
  }
  const articles=Object.freeze({
    'Vocalou':      profile(738,33,.145,.36,.20,1),
    'Plain Calf':   profile(754,30,.128,.33,.18,.98),
    'Castorino':    profile(730,5,.022,.10,.07,1),
    'Suede':        profile(744,6,.024,.11,.075,1),
    'Museum Calf':  profile(730,23,.114,.32,.18,1),
    'G02':          Object.freeze({...profile(254,26,.102,.27,.135,.975,.62,.19),bias:.49,polishStart:.66}),
    'G05':          profile(286,14,.060,.18,.105,.85,.85,.73),
    'Country Calf': profile(235,13,.059,.175,.10,.84,.86,.70),
    'Bourbon Grain':profile(248,17,.072,.215,.125,.89,.9,.76),
    'Hand patina':  profile(730,39,.172,.36,.20,1)
  });
  // On the supplied finished shoes the dark brown toe has a softer relief.
  // Preserve this distinction only for these swatches. The photos show
  // another pattern, so these are visual references, not calibrated scans.
  const recipes=typeof module!=='undefined'&&module.exports?require('./patinas.js'):patinas;
  const variants=Object.freeze({
    ...Object.fromEntries(recipes.map(({value,polish:p})=>
      [value,profile(720,18+29*p,.05+.095*p,.16+.24*p,.08+.12*p,1)])),
    grain5:profile(221,26,.113,.30,.16,.99,.70,.15),
    grain3:profile(261,23,.105,.26,.14,.96,1.08,.88)
  });
  const grains=['G02','G05','Country Calf','Country Calf','Country Calf','Country Calf','Bourbon Grain','Bourbon Grain','Bourbon Grain'];
  const fallback={grain:'Country Calf',suede:'Suede',museum:'Museum Calf',plain:'Plain Calf',patina:'Hand patina'};
  const key=m=>Object.hasOwn(articles,m.article)?m.article:fallback[m.family]||'Plain Calf';
  const get=m=>variants[m.value]||articles[key(m)];
  const attributes=m=>'data-optics="'+(m.family||'plain')+'" data-article="'+key(m)+'" data-finish="'+(variants[m.value]?m.value:'')+'"';
  const atlas=[1080,672];
  // All views use the same hide coordinates. The last looks at the forepart,
  // the underside sees the quarters. These are illustration scales only.
  const views={
    profile:[110,186,1],
    toe:[-353,-156,.89],
    quarter:[85,277,1.21]
  };
  const grainURL=(value,view="profile")=>"assets/surfaces/"+value+(view==="profile"?"-side":"")+".webp";
  // One stable camera across lights. A bounded LRU keeps only nearby decodes
  // alive. The boot can render a single asset without a JS pixel loop.
  const warm=new Map();
  const current=()=>Number(document.documentElement.dataset.light??1);
  const plate=(value,mode=current())=>'assets/light/'+value+'-'+mode+'.webp';
  function prepare(value,mode=current()){
    const url=plate(value,mode);
    if(warm.has(url)){
      const entry=warm.get(url);
      warm.delete(url);warm.set(url,entry);
      return entry.ready;
    }
    const img=new Image();
    img.decoding='async';img.fetchPriority='low';img.src=url;
    const entry={img};
    entry.ready=img.decode().then(()=>true,()=>{
      if(warm.get(url)===entry)warm.delete(url);
      return false;
    });
    warm.set(url,entry);
    if(warm.size>9)warm.delete(warm.keys().next().value);
    return entry.ready;
  }
  function image(m,view){
    if(m.palette){
      const toe=view==='toe';
      const box=toe?[0,0,254,222]:view==='quarter'?[98,260,820,510.22]:[110,186,720,448];
      const [x,y,w,h]=box;
      return `<image data-hide="${m.value}" data-surface="${view}" href="assets/patinas/${m.value}${toe?'-toe':''}.webp" x="${x}" y="${y}" width="${w}" height="${h}" preserveAspectRatio="xMidYMid slice"/>`;
    }
    // Match the visible area of each technical drawing. Enlarging a
    // 360 px suede sample across the entire virtual side magnifies the nap.
    if(m.family==='suede'&&m.swatch&&view!=='profile'){
      const [x,y,size]=view==='toe'?[-8,-24,270]:[240,405,360];
      return `<image data-hide="${m.value}" data-surface="${view}" href="${m.swatch}" x="${x}" y="${y}" width="${size}" height="${size}" preserveAspectRatio="xMidYMid slice"/>`;
    }
    const [x,y,scale]=views[view],p=get(m);
    const grain=m.family==='grain';
    const href=grain?grainURL(m.value,view):m.swatch;
    const width=(grain?720:p.span)*scale;
    const height=(grain?448:p.span)*scale;
    // Rotate the same projection so the polished tip remains at the toe.
    const turn=view==='toe'&&grain?'transform="rotate(-90 127 111) translate(-54 63)"':'';
    return `<image ${turn} data-hide="${m.value}" data-surface="${view}" href="${href}" x="${x}" y="${y}" width="${width}" height="${height}" preserveAspectRatio="xMidYMid slice"/>`;
  }
  // Retain the photographic seam and shadow detail. Soften only the high
  // end of the calf base to avoid transferring a hard polish to coarse hides.
  function tone(m){
    // The black calf photo provides the soft fall-off, seam contrast and
    // specular band. Keep reflected light neutral over the separate dye.
    if(m.palette){
      const satin=[0,.27,.42,.48,.51,.54,.57,.60,.63,.66,.69,.72,.77,.83,.89,.96,1];
      const gloss=[0,.26,.40,.47,.50,.514,.53,.548,.58,.634,.714,.80,.88,.94,.98,1,1];
      return satin.map((v,i)=>(v+(gloss[i]-v)*m.polish).toFixed(4)).join(' ');
    }
    const ramp=m.family==='suede'?[0,.27,.46,.515,.57,.64,.74,.87,1]:[0,.37,.50,.555,.61,.69,.79,.90,1];
    return ramp.map(v=>v>.61?(.61+(v-.61)*get(m).shoulder).toFixed(4):v).join(' ');
  }
  return {articles,grains,plate,current,prepare,get,attributes,image,tone,atlas};
})();
if(typeof module!=='undefined'&&module.exports)module.exports=materials;
