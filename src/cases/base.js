import { portfolio } from "../../portfolio.config.js";
import { icon, tech } from "../ui.js";

const cases=portfolio.projects.filter(p=>p.page);
const index=cases.findIndex(p=>p.id===document.body.dataset.project);
export const project=cases[index];
const next=cases[(index+1)%cases.length];

document.querySelector(".stack").innerHTML=project.technologies.map(tech).join("");
// A plain #id makes the browser jump to the beginning after load.
// Include the local camera position only when arriving from the journey.
const previous=document.referrer ? new URL(document.referrer) : null;
let progress=0;
if (previous?.origin===location.origin && /\/(index\.html)?$/.test(previous.pathname)) {
  try { progress=Number(sessionStorage.getItem("journey:"+project.id)) || 0; } catch {}
}
document.querySelectorAll(".back").forEach(a=>{
  if (progress) a.hash=project.id+"/"+progress;
  a.insertAdjacentHTML("afterbegin",icon("arrow-left"));
});
document.querySelector(".jump").insertAdjacentHTML("beforeend",icon("chevron-down"));
const forward=document.querySelector(".next");
forward.href="./"+next.page;
forward.innerHTML="Siguiente · "+next.title+icon("arrow-right");

export function choose(selector,render,initial=0) {
  const buttons=[...document.querySelectorAll(selector+" button")];
  function select(n) {
    buttons.forEach((button,i)=>button.setAttribute("aria-pressed",String(i===n)));
    render(n);
  }
  buttons.forEach((button,n)=>button.addEventListener("click",()=>select(n)));
  select(initial);
  return select;
}

export function enter(element) {
  if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
    element.getAnimations().forEach(a=>a.cancel());
    element.animate([{opacity:0,transform:"translateY(6px)"},{opacity:1,transform:"none"}],
      {duration:240,easing:"cubic-bezier(.16,1,.3,1)"});
  }
}
