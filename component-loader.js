const componentRegistry=new Map();
async function loadComponent(name){
 if(componentRegistry.has(name))return;
 const response=await fetch(`./components/${name}.html`);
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
 const fragment=entry.template.content.cloneNode(true),root=fragment.firstElementChild;if(!root)return fragment;
 if(options.variant&&root.dataset.variant!==undefined)root.dataset.variant=options.variant;
 for(const [key,value] of Object.entries(options.slots||{})){const slot=root.matches(`[data-slot="${key}"]`)?root:root.querySelector(`[data-slot="${key}"]`);if(slot&&value!=null)slot.textContent=String(value)}
 if(options.label!==undefined){const el=root.querySelector('[data-slot="label"]');if(el)el.textContent=String(options.label)}
 if(options.href&&root instanceof HTMLAnchorElement)root.href=options.href;
 if(options.placeholder){const el=root.matches("input,textarea")?root:root.querySelector("input,textarea");if(el)el.placeholder=options.placeholder}
 if(options.type){const el=root.matches("input,button")?root:root.querySelector("input,button");if(el)el.type=options.type}
 if(options.value!==undefined){const el=root.matches("input,textarea,select")?root:root.querySelector("input,textarea,select");if(el)el.value=options.value}
 if(options.disabled!==undefined){const el=root.matches("button,input,textarea,select")?root:root.querySelector("button,input,textarea,select");if(el)el.disabled=!!options.disabled}
 if(options.imageUrl){const media=root.querySelector('[data-slot="media"]');if(media){const img=document.createElement("img");img.src=options.imageUrl;img.alt=options.imageAlt||"";img.style.cssText=root.classList.contains("project-card")?"width:65%;height:100%;object-fit:contain;object-position:center":"width:100%;height:100%;object-fit:cover";media.replaceChildren(img)}}
 if(options.className)root.classList.add(options.className);return fragment;
}
function mountAllPreviews(target,names=[...componentRegistry.keys()]){for(const name of names){const entry=componentRegistry.get(name);if(entry)target.append(entry.preview.content.cloneNode(true))}}
function syncCarouselControls(carousel){const track=carousel.querySelector(".carousel__content");if(!track)return;const max=track.scrollWidth-track.clientWidth;const prev=carousel.querySelector('[data-action="carousel-prev"]'),next=carousel.querySelector('[data-action="carousel-next"]');if(prev)prev.disabled=track.scrollLeft<=2;if(next)next.disabled=track.scrollLeft>=max-2}
function bindInteractions(root){
 const copyResetTimers=new WeakMap();
 if(root.dataset.interactionsBound)return;root.dataset.interactionsBound="true";
 const gallery=root.querySelector(".carousel:not(.carousel--preview)");let galleryItems=[];let galleryIndex=0;let galleryTrigger=null;
 const slideMotion=(surface,direction,update)=>{
  if(!surface){update();return}
  const offset=direction<0?-52:52;
  const out=surface.animate([{transform:"translateX(0)",opacity:1},{transform:`translateX(${offset}px)`,opacity:.45}],{duration:125,easing:"ease-in",fill:"forwards"});
  out.onfinish=()=>{update();surface.animate([{transform:`translateX(${-offset}px)`,opacity:.45},{transform:"translateX(0)",opacity:1}],{duration:210,easing:"cubic-bezier(.2,.7,.2,1)"})};
 };
 const setupSwipe=(surface,enabled,onSwipe)=>{
  if(!surface)return;
  let start=null;
  surface.addEventListener("pointerdown",e=>{if(!enabled()||(e.pointerType==="mouse"&&e.button!==0))return;start={x:e.clientX,y:e.clientY,id:e.pointerId};surface.style.transition="none";});
  window.addEventListener("pointermove",e=>{if(!start||e.pointerId!==start.id)return;const dx=e.clientX-start.x,dy=e.clientY-start.y;if(Math.abs(dx)>Math.abs(dy)*1.1){surface.style.transform=`translateX(${dx}px)`;surface.style.opacity=String(Math.max(.55,1-Math.abs(dx)/500));}});
  window.addEventListener("pointerup",e=>{if(!start||e.pointerId!==start.id)return;const dx=e.clientX-start.x,dy=e.clientY-start.y;start=null;surface.style.transition="transform 180ms ease, opacity 180ms ease";surface.style.transform="translateX(0)";surface.style.opacity="1";if(Math.abs(dx)>=44&&Math.abs(dx)>Math.abs(dy)*1.2)onSwipe(dx<0?-1:1);});
  surface.addEventListener("pointercancel",()=>{start=null;surface.style.transition="transform 180ms ease, opacity 180ms ease";surface.style.transform="translateX(0)";surface.style.opacity="1";});
 };
 const previewTitles=["The Forgotten Temple","Beyond the Horizon","Ancient Ruins"];
 root.querySelectorAll(".carousel--preview").forEach(preview=>{
  let index=0;const card=preview.querySelector(".carousel__card"),title=preview.querySelector(".carousel__title");
  const update=direction=>{const next=index+(direction<0?1:-1);if(next<0||next>=previewTitles.length)return;slideMotion(card,direction,()=>{index=next;title.textContent=previewTitles[index]})};
  preview.querySelector('[data-action="carousel-preview-prev"]')?.addEventListener("click",()=>update(1));
  preview.querySelector('[data-action="carousel-preview-next"]')?.addEventListener("click",()=>update(-1));
  setupSwipe(card,()=>true,direction=>update(direction));
 });
 const closeGallery=()=>{if(!gallery)return;gallery.hidden=true;document.body.style.overflow="";galleryTrigger?.focus()};
 if(gallery){const card=gallery.querySelector(".carousel__card");setupSwipe(card,()=>!gallery.hidden,direction=>{const next=galleryIndex+(direction<0?1:-1);if(next<0||next>=galleryItems.length)return;slideMotion(card,direction,()=>{galleryIndex=next;renderGalleryItem()})});}
 const renderGalleryItem=()=>{if(!gallery||!galleryItems.length)return;const item=galleryItems[galleryIndex],source=item.querySelector(".works-card__media"),media=gallery.querySelector(".carousel__media"),title=gallery.querySelector(".carousel__title");if(source)media.replaceChildren(...Array.from(source.childNodes,node=>node.cloneNode(true)));title.textContent=item.querySelector(".works-card__title")?.textContent||"Work";const prev=gallery.querySelector('[data-action="carousel-prev"]'),next=gallery.querySelector('[data-action="carousel-next"]');if(prev)prev.disabled=galleryIndex===0;if(next)next.disabled=galleryIndex===galleryItems.length-1};
 const openGallery=(item)=>{if(!gallery)return;galleryItems=Array.from(root.querySelectorAll(".works-card"));galleryIndex=galleryItems.indexOf(item);if(galleryIndex<0)return;galleryTrigger=item;renderGalleryItem();gallery.hidden=false;document.body.style.overflow="hidden";gallery.querySelector('[data-action="carousel-close"]')?.focus()};
 root.addEventListener("click",e=>{
  const workCard=e.target.closest(".works-card");if(workCard&&gallery){e.preventDefault();openGallery(workCard);return}
  if(gallery&&!gallery.hidden&&e.target===gallery){closeGallery();return}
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
   case "navbar-toggle":{const n=a.closest(".site-navbar, .site-navbar-mobile"),open=n.dataset.open==="true";n.dataset.open=String(!open);a.setAttribute("aria-expanded",String(!open));if(n.classList.contains("site-navbar-mobile")){n.querySelector(".site-navbar-mobile__menu").hidden=open;a.setAttribute("aria-label",open?"Open navigation":"Close navigation")}break}
   case "carousel-close":{closeGallery();break}
   case "carousel-prev":{if(gallery&&!gallery.hidden&&galleryIndex>0){const card=gallery.querySelector(".carousel__card");slideMotion(card,1,()=>{galleryIndex--;renderGalleryItem()})}break}
   case "carousel-next":{if(gallery&&!gallery.hidden&&galleryIndex<galleryItems.length-1){const card=gallery.querySelector(".carousel__card");slideMotion(card,-1,()=>{galleryIndex++;renderGalleryItem()})}break}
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
  if(gallery&&!gallery.hidden&&e.key==="Escape"){e.preventDefault();closeGallery();return}
  if(gallery&&!gallery.hidden&&e.key==="ArrowLeft"&&galleryIndex>0){e.preventDefault();galleryIndex--;renderGalleryItem();return}
  if(gallery&&!gallery.hidden&&e.key==="ArrowRight"&&galleryIndex<galleryItems.length-1){e.preventDefault();galleryIndex++;renderGalleryItem();return}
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
window.AzkiComponents={load:loadComponent,loadAll,render,mountAllPreviews,bindInteractions,names:["button","icon-button","badge","divider","navbar","navbar-mobile","work-card","project-card","carousel","footer","footer-mobile","social-links","input","textarea","select","checkbox","radio","switch","toast","skeleton","tabs","accordion","dropdown","tooltip","code-block"]};
