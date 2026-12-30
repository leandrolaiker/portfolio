import { choose, enter, project } from "./base.js";
const stories=[
  "Los escenarios se representan mediante scripts de Bash y PowerShell dentro del laboratorio virtualizado.",
  "AVEVA representa el entorno industrial sobre el que se plantean los ejercicios de simulación.",
  "Kaspersky Industrial CyberSecurity permite revisar la actividad registrada durante cada ejercicio."
];
const zones=document.querySelector(".zones");
const targets=document.querySelector(".targets");
const moduleInfo=document.querySelector(".module");
for (const [i,role] of project.roles.entries()) {
  zones.insertAdjacentHTML("beforeend","<button>0"+(i+1)+" / "+role.label+"</button>");
  targets.insertAdjacentHTML("beforeend",'<button aria-label="'+role.label+'">0'+(i+1)+"</button>");
}
const select=choose(".zones",n=>{
  const role=project.roles[n];
  document.querySelector(".lab").dataset.active=n;
  moduleInfo.innerHTML="<h2>"+role.tools.join(" + ")+"</h2><p>"+stories[n]+"</p>";
  [...targets.children].forEach((button,i)=>button.setAttribute("aria-pressed",String(i===n)));
  enter(moduleInfo);
},1);
[...targets.children].forEach((button,i)=>button.onclick=()=>select(i));
