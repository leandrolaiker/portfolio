// Decorative motion only. Interactive targets remain in their parent coordinate system.
export function instrument(world,device,render) {
  const trace = "h58 q12 0 18 -8 t18 0 t15 8 h31 l10 14 14 -90 15 122 14 -46 h20 q10 0 19 -14 t22 0 t23 14 h43 ";
  device.insertAdjacentHTML("beforebegin", `
    <svg class="ecg" viewBox="0 0 1600 300" preserveAspectRatio="none" aria-hidden="true">
      <defs><path id="rhythm" d="M-60 155 ${trace.repeat(6)}" pathLength="100"/></defs>
      <use href="#rhythm" opacity=".22"/>
      <use class="sweep" href="#rhythm"/>
    </svg>`);
  // Keep the 1173px registration plane and its display together as they tilt.
  const cradle=document.createElement("div");
  cradle.className="cradle";
  device.append(cradle);
  cradle.append(render);
  const enabled=matchMedia("(hover:hover) and (prefers-reduced-motion:no-preference)");
  function tilt(x,y) {
    cradle.style.setProperty("--yaw", (x*10)+"deg");
    cradle.style.setProperty("--pitch", (-y*6)+"deg");
    cradle.style.setProperty("--shine", (x*45)+"%");
  }
  world.addEventListener("pointermove",event=>{
    if (!enabled.matches || event.target.closest(".display, .card")) return;
    tilt(event.clientX/innerWidth*2-1,event.clientY/innerHeight*2-1);
  });
  world.addEventListener("pointerleave",()=>tilt(0,0));
  enabled.addEventListener("change",()=>tilt(0,0));
}

export function terminal(world) {
  const lines=[
    "const lab = {",
    '  id: "LEV-ICS",',
    '  mode: "simulation",',
    '  zones: ["IT", "OT"]',
    "};",
    "",
    "function renderFrame(t) {",
    "  const frame = timeline.at(t);",
    "  grid.draw(frame.nodes);",
    "  panel.show(frame.status);",
    "}"
  ];
  const log = document.createElement("pre");
  log.className="code-layer";
  log.setAttribute("aria-hidden","true");
  lines.forEach((line,n)=>{
    const row = document.createElement("span");
    row.style.setProperty("--order",n);
    row.style.setProperty("--chars",Math.max(1,line.length));
    row.textContent=line || " ";
    log.append(row);
  });
  world.append(log);
}

// Tiny olive shoots aligned with the photograph. A shared gust bends each
// branch about its base, with a delayed response at the lighter tips.
export function foliage(hall) {
  const ns="http://www.w3.org/2000/svg";
  const tree=document.createElementNS(ns,"svg");
  tree.setAttribute("viewBox","0 0 2576 1449");
  tree.setAttribute("preserveAspectRatio","none");
  tree.setAttribute("aria-hidden","true");
  tree.classList.add("foliage");
  const shoots=[
    [-37,-62],[-20,-91],[6,-99],[39,-70],[65,-45],[78,-16],
    [-68,-31],[-57,0],[-23,-36],[27,-51],[52,6],[29,27],[-38,18],
  ];
  for (const [x,y,sign] of [[848,663,1],[1567,666,-1]]) {
    shoots.forEach(([dx,dy],i)=>{
      const twig=document.createElementNS(ns,"g");
      const ox=x+dx*.32*sign, oy=y+dy*.3+16;
      const vx=dx*.68*sign, vy=dy*.7-16;
      twig.style.transformOrigin=ox+"px "+oy+"px";
      twig.style.animationDelay=(-.13*i-(sign===1?0:.5))+"s";
      twig.innerHTML='<path d="M'+ox+' '+oy+' q'+(vx*.48-3)+' '+(vy*.37)+' '+vx+' '+vy+'" fill="none" stroke="#493b28" stroke-width="1.6"/>';
      for(let j=0;j<9;j++) {
        const t=.2+j*.1, k=j%2 ? -1 : 1;
        const angle=Math.atan2(vy,vx)*180/Math.PI+k*(32+12*Math.sin(i+j));
        const tone=["#292419","#9e865a","#3d3921","#d1b384","#58472a"][(i+j)%5];
        const leaf=document.createElementNS(ns,"path");
        leaf.setAttribute("d","M0 0 Q6 -5 15 0 Q5 4 0 0");
        leaf.setAttribute("transform","translate("+(ox+vx*t-5*t*(1-t))+" "+(oy+vy*(.74*t+.26*t*t))+") rotate("+angle+")");
        leaf.setAttribute("fill",tone);
        twig.append(leaf);
      }
      tree.append(twig);
    });
  }
  hall.querySelector(".back").append(tree);
}
