// SPI here always describes the outsole seam. See Decisions-and-review.md for sourcing.
const workshop=(()=>{
  const standardSPI='8–10', artisanSPI='12';
  const spi=s=>(s.waist?artisanSPI:standardSPI)+' SPI · '+(s.waist?'Artisanal':'Standard');
  const hardware=s=>s.plate?'Triumph brass toe plate · No fastening hardware':'Pull-on · No fastening hardware';
  const panel=find('#workshop');
  const guide=[
    ['Waist','Standard','Round on full Vibram rubber. Fiddleback or round on leather, JR and Topy.'],
    ['Outsole stitching',standardSPI+' SPI',artisanSPI+' SPI'],
    ['Heel','Straight on house pairs','Pitched heel available'],
    ['Welt finish','Standard fudging','Fine marks aligned with the stitches'],
    ['Channel','Closed on leather','Closed on leather'],
    ['Lead time','25–30 days','About six months'],
    ['Starting price','$669 USD','$969 USD'],
    ['Returns','14 days on eligible House Spec pairs. MTO · '+commitment.link('mto'),commitment.link('artisanal')]
  ];
  const table='<p>We shape every SoHo over its last by hand. We also sew the welt and stitch the sole by hand. Every pair includes a leather heel counter and toe puff.</p>'+
    '<table><thead><tr><th scope="col">Detail</th><th scope="col">House Spec &amp; MTO</th><th scope="col">Artisanal</th></tr></thead><tbody>'+
    guide.map(([name,base,art])=>'<tr><th scope="row">'+name+'</th><td>'+base+'</td><td>'+art+'</td></tr>').join('')+
    '</tbody></table><p>Look along the welt for a row of fine impressions. Shoemakers call this fudging. When comparing stitches per inch (SPI), count the stitches themselves.</p>'+
    '<p>Turn the boot over to see the Artisanal work. We shape the waist into a smooth curve or a raised central ridge. At the heel, we can refine the pitch for a closer line against the upper.</p>';
  document.querySelectorAll('.finish-comparison').forEach(el=>el.innerHTML=table);
  function sync(s){
    find('#spi-context').textContent='We stitch your '+services[line(s)]+' outsole by hand at '+(s.waist?artisanSPI:standardSPI)+' stitches per inch.'+(s.waist?' We align each stitch with a fine impression on the welt.':' Our Artisanal finish brings the stitches closer together at '+artisanSPI+' SPI.');
    find('#lead-now').textContent=(pending()?'Proposed pair':'Your pair')+' · '+services[line(s)]+' · '+terms(s).split(' · ')[0]+' estimated lead time. Share your destination and we can estimate arrival.';
  }
  const requests={
    delivery:['Delivery & duties',''],
    leather:['Beyond the swatches','Could you source another leather for this SoHo, perhaps through a limited run or group order?'],
    pattern:['A different silhouette','Could we adapt this pattern from a reference photograph?'],
    heel:['A seamless heel','Could you make the back of the upper without a centre seam, keeping my selected heel stack?'],
    last:['A sharper silhouette','Could we explore a sharper almond last or a longer vamp? How would this affect fit?'],
    lining:['Another lining colour','Could you offer another colour for the upper lining and sock liner?']
  };
  function open(kind,s,trigger){
    const [title,idea]=requests[kind],custom=kind!=='delivery';
    find('#workshop-title').textContent=title;
    find('#request-pair').textContent=services[line(s)]+' · '+value('upper',s)+' · '+value('last',s);
    find('#custom-ideas').hidden=!custom;
    const intro=find('#request-intro');
    if(!intro.dataset.leather)intro.dataset.leather=intro.textContent;
    intro.textContent=kind==='leather'?intro.dataset.leather:'Tell us what caught your eye. A reference photo helps us assess the design, price and timing.';
    find('#request-idea').value=kind==='leather'?'':idea;
    find('#request-idea').placeholder=kind==='leather'?'Olive kudu on the same last…':'Describe your preference…';
    find('#request-link').value='';
    const updateDraft=()=>{
      const input=k=>find('#request-'+k).value.trim();
      const message=['Hello Yearn,',custom&&(input('idea')||idea),custom&&input('link')&&'Reference — '+input('link'),
        custom&&'Please confirm the service, any extra cost and return terms before changing the design.',
        input('destination')&&'Destination — '+input('destination'),input('date')&&'Needed by — '+input('date'),
        'Could you confirm dispatch, expected arrival and the total including shipping, taxes and import charges? Is delivered duty paid (DDP) available for my destination?',
        services[line(s)]+' · '+advice.sizeText(s),...rows(s).map(row=>row.join(' — '))];
      find('#request-draft').href=advice.mail(title,message.filter(Boolean).join('\n'));
    };
    panel.oninput=updateDraft;
    updateDraft();studioSheet.open(panel,trigger);
  }
  // The first entry is the house cut. Omit a length the maker cannot supply.
  // A request can be illustrated but needs workshop confirmation and a quote.
  const liners=[
    {value:"half",title:"Half sock liner",coverage:"Heel to arch"},
    {value:"full",title:"Full sock liner",coverage:"Heel to toe",request:true}
  ];
  // The full moulded sole covers the arch. Topy ends at the forepart.
  const canPlate=s=>["leather","jr"].includes(s.sole);
  const allowsWaist=s=>!(s.sole==="vibram" && s.waist==="fiddleback");
  const canBuild=s=>allowsWaist(s) && (!s.plate||canPlate(s));
  function finishOptions(key,s,options){
    if(key!=="waist" && key!=="sole")return options;
    return options.filter(o=>allowsWaist({...s,[key]:o.value}));
  }
  function finishNote(key,s,compare=false){
    const waist=key==="waist" && s.sole==="vibram";
    const sole=key==="sole" && s.waist==="fiddleback";
    if(!waist&&!sole)return "";
    const message=waist?"A fiddleback needs a leather waist. Choose leather, JR or Vibram Topy.":"For a full Vibram rubber sole, choose a standard or round waist.";
    const target=waist?"sole":"waist";
    return '<div class="finish-note">'+message+' <button data-'+(compare?"detail":"part")+'="'+target+'">'+(waist?"Change Sole":"Change Waist")+' →</button></div>';
  }
  return {canPlate,canBuild,finishOptions,finishNote,open,sync,spi,hardware,standardSPI,artisanSPI,liners};
})();
