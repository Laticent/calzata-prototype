// Keep viewing controls out of the purchase state and off the leather.
(()=>{
  const toggle=find('#lighting'), clock=find('#light-clock'), dial=clock.querySelector('input');
  function light(open){
    toggle.setAttribute('aria-expanded',String(open));
    clock.hidden=!open;
    (open?dial:toggle).focus({preventScroll:true});
  }
  clock.addEventListener('focusout',e=>{
    if(e.relatedTarget && e.relatedTarget!==toggle && !clock.contains(e.relatedTarget)){
      clock.hidden=true;
      toggle.setAttribute('aria-expanded','false');
    }
  });
  toggle.onclick=()=>light(clock.hidden);
  document.addEventListener('keydown',event=>{
    if(event.key==='Escape'&&!clock.hidden&&!find('dialog[open]')){
      event.preventDefault();light(false);
    }
  });
  document.addEventListener('click',event=>{
    if(!clock.hidden&&!event.target.closest('.light-clock,#lighting')){
      clock.hidden=true;
      toggle.setAttribute('aria-expanded','false');
    }
  });
  find('#evidence').onclick=()=>{
    if(find('.object').classList.contains('technical'))return modal('Illustration','<p>We illustrate this detail to show its shape and position on your SoHo. Colour, texture and proportions are approximate.</p>');
    const material=topLayer(pair);
    const source=material.request?'This colour study draws on other Yearn shoes. The name describes the shade. We’ll confirm the finish and price for your SoHo.':material.palette?'We simulate the colours of a hand-applied patina. The colour and shading vary from pair to pair.':
      material.image?'We align the house photographs to the same SoHo profile and draw the sole edge and heel to show your choices. You can see the original photographs in the Gallery.':
      material.family==='suede'?'The swatch gives us the colour. A photographed suede SoHo supplies the fine nap, seams and contours. The nap and colour of your pair will vary.':
      material.family==='grain'?'We build the surface from overlapping pieces of the original swatch. The size and direction of the grain and the polish at the toe are estimates.':
      'We layer a leather swatch over a photograph of the SoHo. The grain, scale and colour give an impression of the finished boot.';
    modal(evidenceFor(pair),'<p><strong>'+material.colour+' · '+leatherBook.articleName(material)+'</strong><br>'+(material.tannery||'Tannery on enquiry')+'</p><p>'+source+'</p><p>Daylight keeps the studio lighting. For First Light, Golden Hour and After Dark, we estimate how light falls across the boot using its shape and the leather finish. The original reflections remain visible. Colour and sheen can vary in person.</p><p>Gallery photographs and leather swatches always keep their original light. We illustrate the toe shape, lining and underside separately.</p>');
  };
})();
