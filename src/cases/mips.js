import { choose, enter } from "./base.js";
import { mask } from "../ui.js";

const metrics=[
  ["bpm","Pulso","72","BPM","La frecuencia cardíaca se expresa en latidos por minuto."],
  ["spo2","Oxígeno","98","%","La saturación de oxígeno se representa con un porcentaje y el símbolo SpO₂."],
  ["temp","Temperatura","36,5","°C","La lectura térmica se indica en grados Celsius."],
  ["uv","Radiación UV","4","UV","El índice UV representa la intensidad de la radiación ultravioleta."]
];
const glyph=key=>mask("projects/mips/icons/mips-metric-"+key);
const glass=document.querySelector(".glass");
const readout=document.querySelector(".readout");
const render=document.querySelector(".registered");
new ResizeObserver(([entry])=>{
  render.style.transform="scale("+entry.contentRect.width/1173+")";
}).observe(render.parentElement);

document.querySelector(".measures").innerHTML=metrics.map(([key,title])=>
  "<button>"+glyph(key)+title+"</button>").join("");
choose(".measures",n=>{
  const [key,title,value,unit,info]=metrics[n];
  glass.innerHTML=glyph(key)+"<span>"+title+"</span><b>"+value+"</b><small>"+unit+"</small>";
  readout.innerHTML="<strong>"+value+" "+unit+"</strong> "+info;
  enter(readout);
});
