const root=document.querySelector("#app");
function showToast(){const out=document.querySelector("[data-toast-output]");if(!out)return;const el=document.createElement("div");el.className="toast";el.dataset.tone="success";el.setAttribute("role","status");el.innerHTML='<span class="toast__indicator" aria-hidden="true"></span><div class="toast__body"><p class="toast__title">Link copied</p><p class="toast__message"></p></div><button class="toast__close" type="button" aria-label="Dismiss toast"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18"/></svg></button>';el.querySelector(".toast__message").textContent="The link has been copied to your clipboard.";out.replaceChildren(el);window.setTimeout(()=>el.remove(),4000)}
async function init(){
 const failures=[];
 for(const name of window.AzkiComponents.names){try{await window.AzkiComponents.load(name)}catch(error){failures.push(error.message)}}
 window.AzkiComponents.mountAllPreviews(root);
 root.querySelectorAll('.site-footer [data-slot="social-links"],.site-footer-mobile [data-slot="social-links"]').forEach(slot=>slot.append(window.AzkiComponents.render("social-links")));
 window.AzkiComponents.bindInteractions(root);
 if(failures.length){const p=document.createElement("p");p.setAttribute("role","alert");p.style.color="var(--error)";p.textContent="Could not load: "+failures.join("; ");root.prepend(p)}
 root.addEventListener("click",e=>{if(e.target.closest('[data-action="show-toast"]'))showToast()});
}
init();