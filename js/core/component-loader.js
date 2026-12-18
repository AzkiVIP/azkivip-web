const componentRegistry=new Map();
async function loadComponent(name){
 if(componentRegistry.has(name))return;
 const response=await fetch(`./components/${name}.html?v=20261216-1530`,{cache:"no-store"});
 if(!response.ok)throw new Error(`Unable to load component: ${name} (${response.status})`);
 const parsed=new DOMParser().parseFromString(await response.text(),"text/html");
 const style=parsed.querySelector("style"),template=parsed.querySelector(`template[data-component="${name}"]`),preview=parsed.querySelector("template[data-preview]");
 if(!style||!template||!preview)throw new Error(`Invalid component file: ${name}.html`);
 const css=style.cloneNode(true);css.dataset.componentStyle=name;document.head.append(css);
 componentRegistry.set(name,{template,preview});
}
async function loadAll(names){for(const name of names)await loadComponent(name)}
function render(name,options={}){
 const entry=componentRegistry.get(name);if(!entry)throw new Error(`Component not loaded: ${name}`);
 const fragment=entry.template.content.cloneNode(true);let root=fragment.firstElementChild;if(!root)return fragment;
 if(options.href&&root.tagName==="BUTTON"){
  const link=document.createElement("a");
  for(const attribute of [...root.attributes])link.setAttribute(attribute.name,attribute.value);
  link.innerHTML=root.innerHTML;
  root.replaceWith(link);
  root=link;
 }
 if(options.variant&&root.dataset.variant!==undefined)root.dataset.variant=options.variant;
 for(const [key,value] of Object.entries(options.slots||{})){const slot=root.matches(`[data-slot="${key}"]`)?root:root.querySelector(`[data-slot="${key}"]`);if(slot&&value!=null)slot.textContent=String(value)}
 if(options.label!==undefined){const el=root.querySelector('[data-slot="label"]');if(el)el.textContent=String(options.label)}
 if(options.href){const link=root instanceof HTMLAnchorElement?root:root.querySelector("a");if(link)link.href=options.href;}
 if(options.placeholder){const el=root.matches("input,textarea")?root:root.querySelector("input,textarea");if(el)el.placeholder=options.placeholder}
 if(options.type){const el=root.matches("input,button")?root:root.querySelector("input,button");if(el)el.type=options.type}
 if(options.value!==undefined){const el=root.matches("input,textarea,select")?root:root.querySelector("input,textarea,select");if(el)el.value=options.value}
 if(options.disabled!==undefined){const el=root.matches("button,input,textarea,select")?root:root.querySelector("button,input,textarea,select");if(el)el.disabled=!!options.disabled}
 if(options.imageUrl){const media=root.querySelector('[data-slot="media"]');if(media){const img=document.createElement("img");img.src=options.imageUrl;img.alt=options.imageAlt||"";img.style.cssText="display:block;width:100%;height:100%;object-fit:cover;object-position:center";media.replaceChildren(img)}}
 if(options.className)root.classList.add(options.className);if(name==="toast")window.setTimeout(()=>root.remove(),4000);return fragment;
}
function mountAllPreviews(target,names=[...componentRegistry.keys()]){for(const name of names){const entry=componentRegistry.get(name);if(entry)target.append(entry.preview.content.cloneNode(true))}}
function syncCarouselControls(carousel){const track=carousel.querySelector(".carousel__content");if(!track)return;const max=track.scrollWidth-track.clientWidth;const prev=carousel.querySelector('[data-action="carousel-prev"]'),next=carousel.querySelector('[data-action="carousel-next"]');if(prev)prev.disabled=track.scrollLeft<=2;if(next)next.disabled=track.scrollLeft>=max-2}
function bindInteractions(root){
 const copyResetTimers=new WeakMap();
 if(root.dataset.interactionsBound)return;root.dataset.interactionsBound="true";
 const slideMotion=(surface,direction,update)=>{
  if(!surface){update();return}
  const offset=direction<0?-48:48;
  const out=surface.animate([{transform:"translateX(0)"},{transform:`translateX(${offset}px)`}],{duration:120,easing:"ease-in",fill:"forwards"});
  out.onfinish=()=>{update();surface.animate([{transform:`translateX(${-offset}px)`},{transform:"translateX(0)"}],{duration:190,easing:"cubic-bezier(.2,.7,.2,1)"})};
 };
 root.querySelectorAll(".carousel--preview, .carousel:not(.carousel--preview)").forEach(carousel=>{
  const viewport=carousel.querySelector(".carousel__viewport");
  const track=carousel.querySelector(".carousel__track");
  const slides=track?[...track.querySelectorAll(".carousel__slide")]:[];
  const prev=carousel.querySelector('[data-action="carousel-prev"]');
  const next=carousel.querySelector('[data-action="carousel-next"]');
  if(!viewport||!track||slides.length===0)return;
  let index=0;
  let drag=null;
  const update=()=>{
   track.style.transform=`translate3d(${-index*100}%,0,0)`;
   if(prev)prev.disabled=index===0;
   if(next)next.disabled=index===slides.length-1;
   slides.forEach((slide,i)=>slide.setAttribute("aria-hidden",String(i!==index)));
  };
  const move=delta=>{
   const target=Math.max(0,Math.min(slides.length-1,index+delta));
   if(target===index)return;
   index=target;
   update();
  };
  prev?.addEventListener("click",()=>move(-1));
  next?.addEventListener("click",()=>move(1));
  viewport.addEventListener("pointerdown",event=>{
   if(event.pointerType!=="mouse"||event.button!==0)return;
   drag={x:event.clientX,y:event.clientY,dx:0};
   viewport.setPointerCapture(event.pointerId);
   carousel.classList.add("is-dragging");
  });
  viewport.addEventListener("pointermove",event=>{
   if(!drag)return;
   drag.dx=event.clientX-drag.x;
   const dy=event.clientY-drag.y;
   if(Math.abs(drag.dx)>Math.abs(dy)){
    event.preventDefault();
    const width=viewport.clientWidth||1;
    const min=-(slides.length-1)*width;
    let offset=(-index*width)+drag.dx;
    const resistance=distance=>{
     const limit=width*.18;
     return Math.sign(distance)*limit*(1-(1/(1+Math.abs(distance)/limit)));
    };
    if(offset>0)offset=resistance(offset);
    else if(offset<min)offset=min+resistance(offset-min);
    track.style.transition="none";
    track.style.transform=`translate3d(${offset}px,0,0)`;
   }
  });
  const finishDrag=event=>{
   if(!drag)return;
   const dx=event.clientX-drag.x;
   const dy=event.clientY-drag.y;
   drag=null;
   carousel.classList.remove("is-dragging");
   track.style.transition="";
   if(Math.abs(dx)>55&&Math.abs(dx)>Math.abs(dy)){
    if(dx<0&&index<slides.length-1)move(1);
    else if(dx>0&&index>0)move(-1);
    else update();
   }else update();
  };
  viewport.addEventListener("pointerup",finishDrag);
  viewport.addEventListener("pointercancel",()=>{
   drag=null;
   carousel.classList.remove("is-dragging");
   track.style.transition="";
   update();
  });
  update();
 });
 root.addEventListener("click",e=>{
  const selectTrigger=e.target.closest(".form-select");
  const selectOption=e.target.closest(".form-select__option");
  if(selectOption){
   const field=selectOption.closest(".form-select-field"),trigger=field.querySelector(".form-select"),value=field.querySelector(".form-select__value"),menu=field.querySelector(".form-select__menu");
   field.querySelectorAll(".form-select__option").forEach(option=>option.setAttribute("aria-selected",String(option===selectOption)));
   value.textContent=selectOption.childNodes[0].textContent.trim();value.dataset.placeholder="false";trigger.dataset.value=selectOption.dataset.value;trigger.setAttribute("aria-expanded","false");menu.hidden=true;trigger.focus();
   field.dispatchEvent(new CustomEvent("change",{bubbles:true,detail:{value:selectOption.dataset.value,label:value.textContent}}));
  }else if(selectTrigger){
   const field=selectTrigger.closest(".form-select-field"),menu=field.querySelector(".form-select__menu"),open=selectTrigger.getAttribute("aria-expanded")==="true";
   root.querySelectorAll(".form-select[aria-expanded='true']").forEach(other=>{other.setAttribute("aria-expanded","false");other.closest(".form-select-field").querySelector(".form-select__menu").hidden=true});
   selectTrigger.setAttribute("aria-expanded",String(!open));menu.hidden=open;
   if(!open)menu.querySelector('[aria-selected="true"]')?.focus();
  }
  root.querySelectorAll(".site-navbar-mobile[data-open=\"true\"]").forEach(nav=>{if(!nav.contains(e.target)){nav.dataset.open="false";const toggle=nav.querySelector("[data-action=\"navbar-toggle\"]");toggle?.setAttribute("aria-expanded","false");toggle?.setAttribute("aria-label","Open navigation");nav.querySelector(".site-navbar-mobile__menu").hidden=true}});
  const a=e.target.closest("[data-action]");
  if(a)switch(a.dataset.action){
   case "carousel-close":{const carousel=a.closest(".carousel");if(carousel)carousel.hidden=true;break}
   case "notification-dismiss":{const notification=a.closest(".notification");if(notification)notification.remove();break}
   case "pagination-page":case "pagination-prev":case "pagination-next":{const pagination=a.closest(".pagination");if(!pagination)break;const total=Number(pagination.dataset.totalPages)||pagination.querySelectorAll('[data-action="pagination-page"]').length;const current=Number(pagination.dataset.currentPage)||1;let page=a.dataset.action==="pagination-prev"?current-1:a.dataset.action==="pagination-next"?current+1:Number(a.dataset.page);page=Math.max(1,Math.min(total,page));if(page===current)break;pagination.dataset.currentPage=String(page);pagination.querySelectorAll('[data-action="pagination-page"]').forEach(button=>{const selected=Number(button.dataset.page)===page;if(selected)button.setAttribute("aria-current","page");else button.removeAttribute("aria-current")});const previous=pagination.querySelector('[data-action="pagination-prev"]'),next=pagination.querySelector('[data-action="pagination-next"]');if(previous)previous.disabled=page===1;if(next)next.disabled=page===total;const status=pagination.closest(".component-preview")?.querySelector("[data-pagination-status]");if(status)status.textContent=`Page ${page} of ${total}`;pagination.dispatchEvent(new CustomEvent("paginationchange",{bubbles:true,detail:{page,totalPages:total}}));break}
   case "navbar-toggle":{const n=a.closest(".site-navbar, .site-navbar-mobile"),open=n.dataset.open==="true";n.dataset.open=String(!open);a.setAttribute("aria-expanded",String(!open));if(n.classList.contains("site-navbar-mobile")){n.querySelector(".site-navbar-mobile__menu").hidden=open;a.setAttribute("aria-label",open?"Open navigation":"Close navigation")}break}
   case "tab":{const list=a.closest('[role="tablist"]');list.querySelectorAll('[role="tab"]').forEach(t=>t.setAttribute("aria-selected",String(t===a)));const panel=list.nextElementSibling;if(panel?.matches('[role="tabpanel"],.tabs__panel'))panel.textContent=a.textContent.trim()+" content is selected.";break}
   case "accordion":{const open=a.getAttribute("aria-expanded")==="true";a.setAttribute("aria-expanded",String(!open));if(a.nextElementSibling)a.nextElementSibling.hidden=open;break}
   case "dropdown-toggle":{const open=a.getAttribute("aria-expanded")==="true";a.setAttribute("aria-expanded",String(!open));if(a.nextElementSibling)a.nextElementSibling.hidden=open;break}
  }
  const copyButton=e.target.closest('[data-action="copy-code"]');
  if(copyButton){
   const code=copyButton.closest(".code-block")?.querySelector("code");
   const resetCopy=()=>{delete copyButton.dataset.copied;copyButton.setAttribute("aria-label","Copy code");copyButton.title="Copy code";const label=copyButton.querySelector("span");if(label)label.textContent="Copy";copyResetTimers.delete(copyButton)};
   const showCopied=()=>{copyButton.dataset.copied="true";copyButton.setAttribute("aria-label","Copied");copyButton.title="Copied";const label=copyButton.querySelector("span");if(label)label.textContent="Copied";const previous=copyResetTimers.get(copyButton);if(previous)clearTimeout(previous);copyResetTimers.set(copyButton,setTimeout(resetCopy,1400))};
   const fallbackCopy=()=>{const area=document.createElement("textarea");area.value=code.textContent;area.setAttribute("readonly","");area.style.position="fixed";area.style.opacity="0";document.body.append(area);area.select();const ok=document.execCommand("copy");area.remove();if(!ok)throw new Error("Copy command failed")};
   if(code){(async()=>{try{if(navigator.clipboard?.writeText)await navigator.clipboard.writeText(code.textContent);else fallbackCopy();showCopied()}catch{try{fallbackCopy();showCopied()}catch{copyButton.setAttribute("aria-label","Copy failed");copyButton.title="Copy failed"}}})();}
  }
  const close=e.target.closest(".toast__close");if(close)close.closest(".toast")?.remove();
  root.querySelectorAll(".dropdown__menu:not([hidden])").forEach(menu=>{const d=menu.closest(".dropdown");if(!d?.contains(e.target)){menu.hidden=true;d?.querySelector('[data-action="dropdown-toggle"]')?.setAttribute("aria-expanded","false")}});
  root.querySelectorAll(".form-select[aria-expanded='true']").forEach(trigger=>{const field=trigger.closest(".form-select-field");if(!field.contains(e.target)){trigger.setAttribute("aria-expanded","false");field.querySelector(".form-select__menu").hidden=true}});
 });
 root.addEventListener("keydown",e=>{
  const option=e.target.closest(".form-select__option"),trigger=e.target.closest(".form-select");
  if(trigger&&["ArrowDown","Enter"," "].includes(e.key)){e.preventDefault();if(trigger.getAttribute("aria-expanded")!=="true"){trigger.click();return}trigger.closest(".form-select-field").querySelector(".form-select__option")?.focus()}
  if(!option)return;
  const field=option.closest(".form-select-field"),options=[...field.querySelectorAll(".form-select__option")],index=options.indexOf(option);
  if(e.key==="ArrowDown"||e.key==="ArrowUp"){e.preventDefault();options[(index+(e.key==="ArrowDown"?1:-1)+options.length)%options.length].focus()}
  else if(e.key==="Home"||e.key==="End"){e.preventDefault();options[e.key==="Home"?0:options.length-1].focus()}
  else if(e.key==="Escape"){e.preventDefault();const button=field.querySelector(".form-select");button.setAttribute("aria-expanded","false");field.querySelector(".form-select__menu").hidden=true;button.focus()}
  else if(e.key==="Enter"||e.key===" "){e.preventDefault();option.click()}
 });
}
window.AzkiComponents={load:loadComponent,loadAll,render,mountAllPreviews,bindInteractions,names:["button","icon-button","badge","divider","navbar","navbar-mobile","work-card","project-card","carousel","footer","footer-mobile","social-links","input","textarea","select","checkbox","radio","switch","toast","notification","skeleton","tabs","accordion","dropdown","tooltip","code-block","pagination","empty-state"]};
