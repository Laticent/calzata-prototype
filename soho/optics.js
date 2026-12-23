// Shared illumination model. Directions describe the studio, not measured BRDFs.
// Return diffuse energy and reflection separately. No texture is generated here.
const studioOptics=(()=>{
  const settings=[
    {name:'First Light',line:'Soft, cool morning light',direction:[-.76,.48,.45],rgb:[.80,.96,1.16],fill:.64,key:.57,reflection:.78},
    {name:'Daylight',line:'Neutral midday light'},
    {name:'Golden Hour',line:'Warm, low afternoon sun',direction:[.83,.31,.46],rgb:[1.30,.92,.61],fill:.62,key:.62,reflection:1.04},
    {name:'After Dark',line:'Soft evening illumination',direction:[.22,.88,.42],rgb:[.96,.73,.52],fill:.32,key:.58,reflection:.78}
  ];
  const clamp=x=>Math.max(0,Math.min(1,x));
  const smooth=x=>clamp(x)**2*(3-2*clamp(x));
  const mix=(a,b,t)=>a+(b-a)*t;
  function field(u,v,top,family,profile,mode){
    const preset=settings[mode], [lx,ly,lz]=preset.direction;
    const half=Math.hypot(lx,ly,lz+1);
    let nx,ny,leather=1;
    if(top){
      nx=(u-.5)*2.42;
      ny=(.62-v)*1.47;
    }else{
      const vamp=smooth((u-.3)/.23+(.55-v)*.26);
      const crown=.38+.46*(1-Math.exp(-5.8*Math.max(0,u-.33)));
      const toe=smooth((u-.73)/.31);
      nx=mix((u-.205)*4.1,.26-.18*smooth((u-.45)/.28)+.8*toe,vamp);
      ny=mix((.38-v)*.65,(crown-v)*3.4+.28,vamp);
      const sole=.8+smooth((u-.15)/.39)*.14-.05*toe;
      const elastic=smooth((u-.10)/.06)*smooth((.365-u)/.06)*smooth((.69-v)/.1);
      leather=(1-.95*elastic)*(1-smooth((v-sole+.055)/.065));
    }
    // A smooth lower bound avoids the crease where the approximate normal
    // reaches grazing incidence. Smooth highlights are crucial on box calf.
    const d=1-nx*nx-ny*ny;
    const nz=Math.sqrt(.035+.5*(d+Math.hypot(d,.12))),len=Math.hypot(nx,ny,nz);
    const dot=(nx*lx+ny*ly+nz*lz)/len;
    const cosine=clamp((dot+Math.hypot(dot,.08))*.5);
    const spec=clamp((nx*lx+ny*ly+nz*(lz+1))/(len*half));
    const suede=family==='suede';
    const energy=preset.fill+preset.key*mix(cosine,Math.sqrt(cosine),suede?.25:.08);
    const sheen=suede?.014*(1-nz/len)**2*Math.sqrt(cosine):0;
    const shine=preset.reflection*(leather*(profile.reflection*spec**profile.exponent+sheen)+.003*(1-leather));
    return [energy,shine];
  }
  return {settings,field,smooth,clamp,mix};
})();
if(typeof module!=='undefined'&&module.exports)module.exports=studioOptics;
