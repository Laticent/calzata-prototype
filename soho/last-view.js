// The boot supplies the material and initial A. Only the guide owns these two slots.
const lastView = (() => {
  const grid = find('#last-grid'), stage = find('#last-stage'), slider = find('#last-cut');
  const hint = find('#last-hint'), labels = [find('#last-a'), find('#last-b')];
  const names = {y02:"Almond", y05:"Soft square", y03:"Subtle chisel", y07:"Sharp chisel", y10:"Ivy loafer", n2:"Fuller round"};
  const slots = [null, null], letters = ['A', 'B'];
  let mode = 'texture', upper, touched = false;

  // Share the slider's exact alignment. Keep the solid stroke visible beneath
  // the dashed one where the two profiles coincide.
  function overlay() {
    const [a,b] = slots.map(code => code && alignedToePath(code));
    return `<svg viewBox="0 0 254 222" aria-hidden="true" stroke-linejoin="round">
      ${a ? a+' fill="var(--gold)" fill-opacity=".36"/>' : ''}
      ${b ? b+' fill="var(--sage)" fill-opacity=".32"/>' : ''}
      ${a && b ? '<defs><clipPath id="last-intersection">'+a+'/></clipPath></defs><g clip-path="url(#last-intersection)">'+b+' fill="#25372e" fill-opacity=".62"/></g>' : ''}
      <g fill="none" stroke-width="2">
        ${a ? a+' stroke="var(--gold)"/>' : ''}
        ${b ? b+' stroke="var(--sage)" stroke-dasharray="5 3"/>' : ''}
      </g>
    </svg>`;
  }

  function move(percent,button=false) {
    preview.compare(stage,[find('#last-left'),find('#last-right')],+slider.value,+percent,button);
    slider.value = percent;
    stage.style.setProperty('--cut', percent+'%');
    slider.setAttribute('aria-valuetext', slots[0].toUpperCase()+' '+percent+'%, '+slots[1].toUpperCase()+' '+(100-percent)+'%');
  }

  function draw() {
    const [a,b] = slots, both = a && b, split = !!both && mode !== 'overlay';
    stage.dataset.mode = mode;
    stage.classList.toggle('last-split', split);
    slider.hidden = find('#last-center').hidden = !split;
    find('#last-empty').hidden = !!(a || b);
    const drawToe = (code, id) => code ? toeDrawing(id,code,upper,mode==='texture') : '';
    for(const [name,code] of [['left',a],['right',b]]){
      const host=find('#last-'+name);
      if(mode==='overlay'&&name==='left')preview.swap(host,[mode,a,b].join('/'),()=>overlay());
      else if(mode==='overlay'||!code)preview.reset(host);
      else preview.swap(host,[code,mode,upper.value].join('/'),id=>drawToe(code,id));
    }
    if (split) move(+slider.value);

    labels.forEach((label,i) => {
      const code = slots[i]?.toUpperCase();
      label.disabled = !split;
      label.textContent = letters[i]+' · '+(code || 'Choose a last');
      label.setAttribute('aria-label', split ? 'Show all of '+code : label.textContent);
    });
    hint.textContent = both
      ? (split ? 'Drag to compare. Tap a selected tile to replace it.' : 'Tap a selected tile to replace it. Your boot stays the same.')
      : a || b ? 'Choose a second last. You can change either selection.' : 'Select any two lasts below to compare their toe shapes.';

    grid.querySelectorAll('button').forEach(button => {
      const code = button.dataset.code, index = slots.indexOf(code);
      const letter = letters[index] || '';
      button.dataset.slot = letter;
      button.setAttribute('aria-pressed', String(index !== -1));
      button.setAttribute('aria-label', [code.toUpperCase(),names[code],letter && 'Selected as '+letter].filter(Boolean).join(', '));
      button.querySelector('b').textContent = letter;
    });
    find('#last-advice').innerHTML = slots.map((code,i) => code
      ? '<p><strong>'+letters[i]+' · '+code.toUpperCase()+'</strong><span>'+fitNotes[code]+'</span></p>' : '').join('');
  }

  // Keep the material and slot choices live. Coalesce off-screen changes
  // into one draw before the guide scrolls into view.
  let nearby = true, dirty = false;
  const refresh = () => { if (dirty) paint(); };
  if (window.IntersectionObserver) {
    const guide = find('#last-comparison');
    const observer = new IntersectionObserver(([entry]) => {
      nearby = entry.isIntersecting;
      if (nearby) refresh();
    }, {rootMargin:'700px 0px'});
    observer.observe(guide);
    guide.addEventListener('focusin',refresh);
    window.addEventListener('beforeprint',refresh);
  }
  function paint() {
    dirty = false;
    grid.innerHTML = lasts.map(({value:code}) => '<button data-code="'+code+'">'+
      toeDrawing('guide-'+code,code,upper,mode==='texture')+
      '<strong><b></b>'+code.toUpperCase()+'</strong><small>'+names[code]+'</small></button>').join('');
    draw();
  }

  grid.onclick = e => {
    const button = e.target.closest('button');
    if (!button) return;
    const code = button.dataset.code, index = slots.indexOf(code), vacant = slots.indexOf(null);
    if (index !== -1) slots[index] = null;
    else if (vacant !== -1) slots[vacant] = code;
    else {
      hint.textContent = 'Tap '+slots[0].toUpperCase()+' or '+slots[1].toUpperCase()+' to free a place for '+code.toUpperCase()+'.';
      return;
    }
    touched = true;
    slider.value = 50;
    draw();
  };
  slider.oninput = () => move(+slider.value);
  labels[0].onclick = () => move(100,true);
  labels[1].onclick = () => move(0,true);
  find('#last-center').onclick = () => move(50);
  const controls = Array.from(document.querySelectorAll('.last-controls button'));
  controls.forEach(button => {
    button.onclick = () => {
      mode = button.id.slice('last-'.length);
      controls.forEach(item => item.setAttribute('aria-pressed', String(item===button)));
      paint();
    };
  });

  function sync(boot) {
    const material = topLayer(boot);
    if (upper === material && (touched || slots[0] === boot.last)) return;
    if (!touched) slots[0] = boot.last;
    upper = material;
    find('#last-leather').textContent = upper.title;
    find('#last-origin').textContent = [upper.tannery,upper.article].filter(Boolean).join(' · ');
    dirty = true;
    if (nearby) paint();
  }
  return {sync};
})();
