const root=document.querySelector("#app");
function showToast(){const out=document.querySelector("[data-toast-output]");if(!out)return;const el=document.createElement("div");el.className="toast";el.dataset.tone="success";el.setAttribute("role","status");el.innerHTML='<span class="toast__indicator"></span><div class="toast__body"><p class="toast__title">Saved</p><p class="toast__message"></p></div><button class="toast__close" type="button" aria-label="Dismiss notification">×</button>';el.querySelector(".toast__message").textContent="Your changes have been saved.";out.replaceChildren(el)}
async function init(){
 const failures=[];
 for(const name of window.AzkiComponents.names){try{await window.AzkiComponents.load(name)}catch(error){failures.push(error.message)}}
 window.AzkiComponents.mountAllPreviews(root);
 root.append(window.AzkiComponents.render("carousel"));
 root.querySelectorAll('.site-footer [data-slot="social-links"],.site-footer-mobile [data-slot="social-links"]').forEach(slot=>slot.append(window.AzkiComponents.render("social-links")));
 window.AzkiComponents.bindInteractions(root);
 if(failures.length){const p=document.createElement("p");p.setAttribute("role","alert");p.style.color="var(--error)";p.textContent="Could not load: "+failures.join("; ");root.prepend(p)}
 root.addEventListener("click",e=>{if(e.target.closest('[data-action="show-toast"]'))showToast()});
}
init();