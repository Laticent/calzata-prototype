// A single native dialog owns the backdrop, focus trap and return to the page.
// Move the live view instead of rebuilding it, keeping form values and drafts.
const studioSheet=(()=>{
  const host=find('#studio-sheet'), library=find('#sheet-library');
  const trail=[];
  const current=()=>host.firstElementChild;
  const labels={commitment:'Final Sale',panel:'Review',compare:'Services',duo:'Comparison',advice:'Fit',reference:'Reference Pair'};
  function display(view){
    host.dataset.view=view.id;
    const parent=trail.at(-1)?.view;
    host.dataset.from=parent?.id||'';
    for(const attr of ['aria-labelledby','aria-describedby']){
      const ref=view.getAttribute(attr);
      if(ref)host.setAttribute(attr,ref);
      else host.removeAttribute(attr);
    }
    const back=view.querySelector(':scope > button.dismiss');
    if(back){
      back.dataset.closeLabel ||= back.getAttribute('aria-label');
      back.classList.toggle('sheet-back',!!parent);
      back.textContent=parent?'Back to '+(labels[parent.id]||'My Pair'):'×';
      back.setAttribute('aria-label',parent?back.textContent:back.dataset.closeLabel);
    }
    host.append(view);
  }
  function open(view,trigger=document.activeElement){
    const previous=current();
    if(previous===view){view.scrollTop=0;return}
    if(previous){
      const scroll=[previous,...previous.querySelectorAll('#duo-scroll,.hide-pop,textarea')].map(el=>[el,el.scrollTop]);
      trail.push({view:previous,trigger,scroll});
      // Keep suspended forms off the document so a second instance can reuse field IDs.
      if(previous.id===view.id)previous.remove();
      else library.append(previous);
    }
    display(view);
    const title=find('#'+host.getAttribute('aria-labelledby'));
    title.tabIndex=-1;
    if(!host.open)host.showModal();
    view.scrollTop=0;
    title.focus({preventScroll:true});
  }
  function back(){
    const view=current();
    if(!view)return;
    const previous=trail.pop();
    if(!previous)host.close();
    if(previous?.view.id===view.id)view.remove();
    else library.append(view);
    if(previous)display(previous.view);
    // Recalculate the originating view before restoring its focus and scroll.
    view.dispatchEvent(new Event('sheetleave'));
    if(!previous)return;
    const {scroll,trigger}=previous;
    for(const [el,y] of scroll)el.scrollTop=y;
    const target=previous.view.contains(trigger)?trigger:
      previous.view.querySelector('.fit-prompt [data-advice],[data-priorities]') || previous.view.querySelector('h2');
    target?.focus({preventScroll:true});
  }
  host.addEventListener('cancel',event=>{
    event.preventDefault();
    if(current()?.dispatchEvent(new Event('sheetcancel',{cancelable:true})))back();
  });
  return {open,back,current,contains:view=>current()===view||trail.some(entry=>entry.view===view)};
})();
