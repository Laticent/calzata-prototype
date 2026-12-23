// These are marks a customer can report from a pair, never a stock list,
// a conversion chart or a claim that every combination can be ordered.
// Sources are keyed to the maker in Fitting-sources.md.
const fitCatalogue=(()=>{
  const split=s=>s?s.split(' '):[];
  const makers=[];
  function add(name,scale='',lasts=[],widths='',aliases=''){
    makers.push({name,scale,lasts:Array.isArray(lasts)?lasts:split(lasts),widths:split(widths),aliases});
  }
  add('Carmina','UK','Alcudia Artá Balitx Buger Calvia Costitx Detroit Forest Genova Inca Llubi Mestral Oscar Pina Queens Rain Randa Rayder Robert Sineu Simpson Soller Tebas Tims Uetam','E EE EEE','carmina shoemaker');
  add('TLB Mallorca','UK',['Alan','Goya','Howard','Jones','Lincoln','Madison','Oliver','Picasso','Queens','Van Gogh','Velázquez','111','222'],'E F G H H+','tlb artista');
  add('Meermin','UK','Dani Hiro Mon Negon Nova Olfe Rois Ron Sway','E');
  add('Gaziano & Girling','UK',['C39','Deco Round','Deco Square','DG70','GG06','KN14','MH71','R18','TG73'],'D E F G','gg g&g gaziano and girling');
  add('Crockett & Jones','UK','140 224 228 236 314 325 335 336 337 341 348 360 363 365 367 371 373 375 376 378 379 391 392 393 394 613 617 618 620 621','D E F G','cj c&j crockett and jones');
  add('Edward Green','UK','64 72 82 125 137 184 202 303 389 606 818 915','B C D E F','eg');
  add('Joseph Cheaney & Sons','UK','107 125 130 140 142 146 175 200 205 207 208 214 225 4436 5203 6184 10298 11028 12508 15216','F G','cheaney');
  add('Tricker’s','UK','4444 4497s W2298 13501 11659 2161 4537 5402R 6230','5 6');
  add('Loake','UK','Capital Jockey','F G');
  add('Allen Edmonds','US','42 42N 64 65 79 97 108 201 511 511G 943B 1757 1943 2016 2020 2042 2072 2321 2622 2623','AAAA AAA AA A B C D E EE EEE','ae');
  add('Alden','US','Aberdeen Barrie Trubalance Van','B C D E EE EEE');
  add('Grant Stone','US','Leo','D E EEE');
  add('Carlos Santos','UK','234 316 333 362 387 389 397 401 445 462','','carlo santos');
  add('Yearn','UK','Y02 Y03 Y05 Y07 Y10 N2','E F','yearn shoemaker');
  add('October Tenth','UK','AN Hai Huang K O Pu Shang','E F','oct tenth octtenth october 10th');
  add('Oriental','','407 419 715 808 808LO 808HI 1001 1206 1216 7950 7965 Ginza','D E EE','oriental shoemaker');
  add('Vass','EU','3636 BP F K P P2 R S U','F G','vass shoes');
  add('Saint Crispin’s','UK','Classic','','st crispins');
  add('Paolo Scafora','UK','Door Q R Vola');
  add('Antonio Meccariello','UK',['Chisel 2','Soft Square']);
  add('Heinrich Dinkelacker','','Buda');
  add('Passus','UK','2000');
  add('Septième Largeur','','277 700 863 909 7505 7751','','7l');
  // Maker recognition can precede last coverage. No generic or invented
  // shapes are supplied for an undocumented maker.
  for(const name of ['Acme Shoemaker','Berluti','Berwick 1707','Blazing Wonders Shoemaker','Bontoni','Buday','Church’s','Corthay','Enzo Bonafé','George Cleverley','Heschung','Hiro Yanagimachi','J.M. Weston','Jacques & Déméter','John Lobb','Magnanni','Miyagi Kogyo','Myrqvist','Paraboot','Rancourt & Co.','Regal','Santoni','Scotch Grain','Stefano Bemer','Twinkima.G','Union Imperial','Yanko','Yohei Fukuda','Aubercy','Sagara','Winson','Silvano Lattanzi','Ludwig Reiter','Lottusse','Maftei','Norman Vilalta','Barker','Löf & Tung','Moreschi','Cobbler Union'])add(name);
  makers.sort((a,b)=>a.name.localeCompare(b.name,'en'));
  const get=name=>makers.find(m=>m.name===name);
  // A generic transcription menu is identified as such in the view.
  const marks=split('AAAA AAA AA A B C D E EE EEE EEEE F G H H+ 1 2 3 4 5 6 7 8 9');
  const widths=(m,last,scale)=>{
    if(m.name==='TLB Mallorca'&&scale==='US')return ['B','C','D','E','EE','EEE'];
    if(!m.widths.length)return marks;
    if(m.name==='Yearn'&&last==='Y03')return ['F'];
    if(m.name==='Oriental'&&m.lasts.includes(last))return last==='715'?['EE']:last==='407'?['D']:last==='7950'?['D','E']:['E'];
    if(m.name==='Carmina'&&m.lasts.includes(last)&&!['Detroit','Forest','Rain','Uetam'].includes(last))return ['E','EE'];
    return m.widths;
  };
  const scales={UK:[1,18],US:[2,19],EU:[30,54],'JP (cm)':[19,36],'Not sure':[1,54]};
  const sizes=scale=>{
    if(!Object.hasOwn(scales,scale))return [];
    const [low,high]=scales[scale];
    return Array.from({length:2*(high-low)+1},(_,n)=>String(low+n/2));
  };
  return {makers,get,widths,scales,sizes};
})();
