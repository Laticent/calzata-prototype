// Customer-reported history is deliberately separate from the fit saved for
// a Yearn last. A reference never selects a size or changes the configured pair.
const fittingBook=(()=>{
  const catalogue=fitCatalogue, storageKey='soho.lustre.references.v1';
  const view=find('#reference'),picker=find('#makers'),list=find('#maker-list');
  const search=find('#maker-search'),remember=find('#remember-book');
  const brand=find('#ref-brand'),form=find('#ref-form'),feel=find('#ref-feel');
  const fields=Object.fromEntries(['last','scale','size','width'].map(k=>[k,find('#ref-'+k)]));
  const feelings=['Just right','Slightly snug','Slightly roomy'];
  const unknown='Not sure',missing='Not listed';
  const menuValues=(values)=>[...values,unknown,missing];
  const parts=['brand','last','scale','size','width','feel'];
  const key=r=>parts.slice(0,-1).map(k=>r[k]).join('|');
  const valid=r=>{
    if(!parts.every(k=>typeof r?.[k]==='string'))return false;
    const m=catalogue.get(r.brand);
    return m&&menuValues(m.lasts).includes(r.last)&&Object.hasOwn(catalogue.scales,r.scale)
      &&menuValues(catalogue.sizes(r.scale)).includes(r.size)
      &&menuValues(catalogue.widths(m,r.last,r.scale)).includes(r.width)&&feelings.includes(r.feel);
  };
  let pairs=[],editing=-1,maker=null;
  try{
    const data=JSON.parse(localStorage.getItem(storageKey)||'[]');
    if(Array.isArray(data))pairs=data.filter(valid).slice(0,3).map(r=>Object.fromEntries(parts.map(k=>[k,r[k]])));
    remember.checked=pairs.length>0;
  }catch{ /* Without storage the current visit still works. */ }
  function save(){
    const status=find('#book-storage');
    status.textContent='';
    if(!pairs.length)remember.checked=false;
    try{
      if(remember.checked)localStorage.setItem(storageKey,JSON.stringify(pairs));
      else localStorage.removeItem(storageKey);
    }catch{
      status.textContent=remember.checked?'Storage unavailable. These changes last for this visit.':'Check browser storage to remove any earlier copy.';
      remember.checked=false;
    }
  }
  remember.onchange=save;
  const known=v=>v!==unknown&&v!==missing;
  const sizeLabel=r=>(known(r.scale)?r.scale+' ':'')+(known(r.size)?r.size.replace('.5','½'):'Size '+r.size.toLowerCase())+(known(r.scale)?'':' · System unknown');
  const line=r=>[sizeLabel(r),known(r.width)?'Width '+r.width:'Width '+r.width.toLowerCase(),r.feel].join(' · ');
  const brief=()=>pairs.map((r,i)=>['Reference '+(i+1)+' (customer reported)',r.brand,'Last '+r.last,sizeLabel(r),'Width '+r.width,r.feel].join(' — ')).join('\n');
  function render(){
    const rows=find('#book-pairs');
    rows.replaceChildren();
    pairs.forEach((r,i)=>{
      const button=document.createElement('button');
      button.type='button';button.className='book-row';
      const head=document.createElement('strong'),sub=document.createElement('small'),edit=document.createElement('span');
      head.textContent=r.brand+' · '+(known(r.last)?r.last:'Last '+r.last.toLowerCase());
      sub.textContent=line(r);edit.textContent='Edit';
      button.append(head,sub,edit);button.onclick=()=>open(i,button);
      rows.append(button);
    });
    find('#book-permissions').hidden=!pairs.length;
    find('#book-purpose').textContent=pairs.length?'Your SoHo size stays the same.':'Choose a pair you wear often so our shoemakers can compare the fit.';
    const add=find('#add-reference');add.hidden=pairs.length===3;
    add.textContent=pairs.length?'＋ Add Another Pair':'＋ Add a Reference Pair';
  }
  function set(field,placeholder,values,selected=''){
    const control=fields[field];
    control.replaceChildren(new Option(placeholder,''));
    for(const v of values){
      let title=v;
      if(field==='size')title=v.replace('.5','½');
      if(field==='last'&&v===unknown)title='I don’t know my last';
      if(field==='last'&&v===missing)title='My last isn’t listed';
      control.add(new Option(title,v));
    }
    control.value=values.includes(selected)?selected:'';
    control.disabled=!maker||!values.length;
  }
  function widths(value){
    const codes=maker?catalogue.widths(maker,fields.last.value,fields.scale.value):[];
    set('width','Select',menuValues(codes),value);
    find('#ref-help').textContent=!maker?'Choose the brand first.':[
      !maker.lasts.length?'Choose “My last isn’t listed” to share the size alone.':'',
      !maker.widths.length?'We show common width markings here. Use the one inside your shoe.':
        maker.name==='TLB Mallorca'&&['US','UK'].includes(fields.scale.value)?'Widths follow the '+fields.scale.value+' column of TLB’s fitting guide.':'Unsure about a marking? Choose “Not sure”.'
    ].filter(Boolean).join(' ');
  }
  function sizes(value){
    set('size','Select',fields.scale.value?menuValues(catalogue.sizes(fields.scale.value)):[],value);
  }
  function select(m,r={}){
    maker=m;
    brand.textContent=m?.name||'Select Brand';brand.classList.toggle('empty',!m);
    set('last','Select Last',menuValues(m?.lasts||[]),r.last);
    set('scale','Select',Object.keys(catalogue.scales),r.scale||m?.scale);
    sizes(r.size);widths(r.width);
    feel.querySelectorAll('input').forEach(el=>{el.checked=el.value===r.feel;el.disabled=!m});
    find('#ref-submit').disabled=!m;
    find('#ref-error').hidden=true;
  }
  fields.last.onchange=()=>widths('');
  fields.scale.onchange=()=>{sizes('');widths('')};
  form.addEventListener('change',()=>find('#ref-error').hidden=true);
  for(const name of feelings){
    const label=document.createElement('label'),input=document.createElement('input');
    input.type='radio';input.name='feel';input.value=name;input.required=true;
    label.append(input,document.createTextNode(name));feel.append(label);
  }
  const normalize=v=>v.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]/g,'');
  function results(){
    const q=normalize(search.value),recent=new Set(pairs.map(r=>r.brand));
    const matches=catalogue.makers.filter(m=>normalize(m.name).includes(q)||normalize(m.aliases).includes(q));
    list.replaceChildren();
    function group(label,items){
      if(!items.length)return;
      const heading=document.createElement('p');heading.className='eyebrow';heading.textContent=label;list.append(heading);
      for(const m of items){
        const b=document.createElement('button');b.type='button';b.textContent=m.name;
        b.setAttribute('aria-pressed',String(m===maker));
        b.onclick=()=>{
          if(m!==maker)select(m);
          studioSheet.back();
        };
        list.append(b);
      }
    }
    if(!q)group('Your makers',matches.filter(m=>recent.has(m.name)));
    group(q?'Search results':'All makers',matches.filter(m=>q||!recent.has(m.name)));
    if(!matches.length)list.textContent='No matching makers. Try another spelling.';
    find('#maker-status').hidden=true;
    picker.scrollTop=0;
  }
  search.oninput=results;
  brand.onclick=()=>{
    search.value='';results();
    studioSheet.open(picker,brand);
  };
  find('#maker-missing').onclick=()=>{
    find('#skip-maker').textContent=editing<0?'Continue Without This Pair':'Keep Original Pair';
    find('#maker-status').hidden=false;
    find('#maker-status').scrollIntoView({block:'nearest'});
  };
  find('#skip-maker').onclick=()=>{studioSheet.back();studioSheet.back()};
  function open(i,anchor){
    editing=i;
    const r=pairs[i];
    find('#ref-title').innerHTML=r?'Edit Reference <em>Pair</em>':'A Reference <em>Pair</em>';
    find('#ref-submit').textContent=r?'Save Changes':'Add Pair';
    find('#ref-remove').hidden=!r;
    select(catalogue.get(r?.brand),r);
    studioSheet.open(view,anchor);
  }
  function done(i){
    save();render();studioSheet.back();
    find('#fit-input').dispatchEvent(new Event('bookchange'));
    const target=find('#book-pairs').children[i]||find('#add-reference');
    target.focus({preventScroll:true});target.scrollIntoView({block:'nearest'});
  }
  find('#add-reference').onclick=e=>open(-1,e.currentTarget);
  find('#ref-remove').onclick=()=>{
    if(editing<0)return;
    pairs.splice(editing,1);done(editing);
  };
  form.onsubmit=e=>{
    e.preventDefault();
    const r={brand:maker?.name,feel:form.elements.feel.value};
    for(const [name,control] of Object.entries(fields))r[name]=control.value;
    const error=find('#ref-error');
    if(!valid(r)||pairs.some((p,i)=>i!==editing&&key(p)===key(r))){
      error.textContent=valid(r)?'This reference is already in your book. Edit the existing pair to change its fit.':'Check the marked size and fit.';
      error.hidden=false;return;
    }
    if(editing<0&&pairs.length>=3)return;
    const i=editing<0?pairs.length:editing;
    pairs[i]=r;done(i);
  };
  render();
  return {brief,get count(){return pairs.length},clear(){pairs=[];save();render()}};
})();
