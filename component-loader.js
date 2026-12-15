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
 if(options.imageUrl){const media=root.querySelector('[data-slot="media"]');if(media){const img=document.createElement("img");img.src=options.imageUrl;img.alt=options.imageAlt||"";img.style.cssText="width:100%;height:100%;object-fit:cover";media.replaceChildren(img)}}
 if(options.className)root.classList.add(options.className);return fragment;
}
function mountAllPreviews(target,names=[...componentRegistry.keys()]){for(const name of names){const entry=componentRegistry.get(name);if(entry)target.append(entry.preview.content.cloneNode(true))}}
function bindInteractions(root){
 if(root.dataset.interactionsBound)return;root.dataset.interactionsBound="true";
 root.addEventListener("click",e=>{
  const a=e.target.closest("[data-action]");
  if(a)switch(a.dataset.action){
   case "navbar-toggle":{const n=a.closest(".site-navbar"),open=n.dataset.open==="true";n.dataset.open=String(!open);a.setAttribute("aria-expanded",String(!open));break}
   case "tab":{const list=a.closest('[role="tablist"]');list.querySelectorAll('[role="tab"]').forEach(t=>t.setAttribute("aria-selected",String(t===a)));const panel=list.nextElementSibling;if(panel?.matches('[role="tabpanel"],.tabs__panel'))panel.textContent=a.textContent.trim()+" content is selected.";break}
   case "accordion":{const open=a.getAttribute("aria-expanded")==="true";a.setAttribute("aria-expanded",String(!open));if(a.nextElementSibling)a.nextElementSibling.hidden=open;break}
   case "dropdown-toggle":{const open=a.getAttribute("aria-expanded")==="true";a.setAttribute("aria-expanded",String(!open));if(a.nextElementSibling)a.nextElementSibling.hidden=open;break}
  }
  const close=e.target.closest(".toast__close");if(close)close.closest(".toast")?.remove();
  root.querySelectorAll(".dropdown__menu:not([hidden])").forEach(menu=>{const d=menu.closest(".dropdown");if(!d?.contains(e.target)){menu.hidden=true;d?.querySelector('[data-action="dropdown-toggle"]')?.setAttribute("aria-expanded","false")}});
 });
}
window.AzkiComponents={load:loadComponent,loadAll,render,mountAllPreviews,bindInteractions,names:["button","icon-button","badge","divider","navbar","work-card","footer","input","textarea","select","checkbox","radio","switch","toast","skeleton","tabs","accordion","dropdown","tooltip"]};