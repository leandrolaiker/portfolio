import { choose, enter } from "./base.js";
const chapters=[
  ["Organización","Preparar la recepción","El organizador arma la lista de invitados, busca proveedores y carga la información que EVA va a necesitar para responder preguntas."],
  ["Invitados","Llegar y orientarse","Al llegar, el invitado se acredita con un código QR. Puede hablar con el avatar de EVA para pedir indicaciones sin perder tiempo buscando a alguien del equipo."],
  ["Análisis","Aprender del encuentro","El analista revisa los ingresos y las opiniones recogidas durante la jornada. Los tableros y el informe posterior ayudan a planificar el siguiente evento."]
];
const story=document.querySelector(".story");
const figure=document.querySelector(".ballroom");
choose(".moments",i=>{
  const [role,heading,description]=chapters[i];
  story.innerHTML="<h2>"+heading+"</h2><p>"+description+"</p>";
  figure.dataset.moment=i;
  figure.querySelector("figcaption").textContent="0"+(i+1)+"  /  "+role;
  enter(story);
});
const replies=[
  "Mostrá el código QR de tu invitación en el acceso principal. Si no lo encontrás, el equipo de recepción puede ayudarte.",
  "La recepción es en el Salón Olivo. Desde el ingreso, seguí el pasillo hasta la primera puerta a la izquierda.",
  "La charla de apertura empieza a las 19 en el salón principal. Las puertas se abren quince minutos antes."
];
const reply=document.querySelector(".reply");
choose(".questions",i=>{
  if (i<0) return;
  reply.textContent=replies[i];
  enter(reply);
},-1);
