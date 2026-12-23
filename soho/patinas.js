// Visual recipes for the SoHo. Descriptive study names, no manufacturer
// colour codes. Reference numbers follow the order of the eight supplied photos.
const patinas=(()=>{
  function finish(value,title,palette,reference,request,cloud,tip,polish,story){
    return Object.freeze({value,title,palette,reference,request,cloud,tip,polish,story});
  }
  return [
    finish('cognac','Burnished Cognac',['#753622','#d87826','#351a1a'],7,false,.28,.49,.96,'An amber glow follows the forefoot into a chestnut toe.'),
    finish('oxblood','Oxblood',['#68212d','#a74a45','#220f1b'],0,false,.48,.84,.88,'Wine red in the light, almost black in shadow.'),
    finish('olive','Smoked Olive',['#514e31','#888355','#191c1b'],0,false,.61,.79,.71,'Soft olive and bronze give way to a charcoal toe.'),
    finish('navy','Midnight Blue',['#142b40','#49718a','#080b18'],5,false,.73,.96,.98,'Clouds of deep blue settle behind an ink-dark toe.'),
    finish('smoke','Silver Smoke',['#3c3341','#95898b','#100e19'],1,true,1,.97,1,'Pale clouds of silver break through the dark calf.'),
    finish('violet','Dusk Violet',['#52425c','#907184','#141128'],2,true,.13,.87,.55,'A soft violet wash deepens to indigo at the toe.'),
    finish('aubergine','Aubergine',['#462342','#905581','#1b1026'],3,true,.25,.87,.98,'Plum light fills the centre between darker seams.'),
    finish('graphite','Blue Graphite',['#222134','#555a73','#0c0b16'],4,true,.49,.94,1,'A blue sheen runs along the near-black calf.'),
    finish('walnut','Walnut',['#594338','#b17c51','#231e25'],6,true,.42,.53,.83,'Warm walnut comes through a cool brown wash.'),
    finish('umber','Smoked Umber',['#523b32','#a07a5a','#0e0e1d'],8,true,.95,1,1,'Umber and charcoal meet just behind a mirror-dark toe.')
  ];
})();
if(typeof module!=='undefined'&&module.exports)module.exports=patinas;
