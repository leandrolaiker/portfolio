// Apertures sit just inside the illuminated frame in the original 2576×1449 photo.
// They are deliberately smaller than the accessible hit areas from the catalog.
const apertures = [
  [[174,229],[410,356],[410,1092],[174,1182]],
  [[562,428],[690,492],[690,998],[562,1050]],
  [[1685,503],[1801,447],[1801,1020],[1685,982]],
  [[2077,318],[2386,138],[2386,1252],[2077,1118]]
];
const room = new URL("../assets/projects/sage/images/sage-ballroom.jpg",import.meta.url);
const ns = "http://www.w3.org/2000/svg";
const points = vertices => vertices.map(v=>v.join(",")).join(" ");
const between = (a,b,t) => a.map((v,i)=>v+(b[i]-v)*t);

function gradient(name,colors,vertical=false) {
  const stops=colors.map(([offset,color,opacity=1])=>
    `<stop offset="${offset}" stop-color="${color}" stop-opacity="${opacity}"/>`).join("");
  return `<linearGradient id="${name}" x2="${vertical?0:1}" y2="${vertical?1:0}">${stops}</linearGradient>`;
}

// Project the whole inscription onto its door. Vertical edges stay upright,
// while horizontal lines converge at the same point as the sill and lintel.
export function projectSigns(hall,labels) {
  const observer=new ResizeObserver(([{contentRect:{width,height}}])=>{
    if (!width || !height) return;
    const sx=width/2576, sy=height/1449;
    const centers=Array.from(labels,label=>label.offsetTop/sy);
    labels.forEach((label,i)=>{
      const [a,b,c,d]=apertures[i];
      const span=b[0]-a[0];
      const left=d[1]-a[1], right=c[1]-b[1];
      const mean=(left+right)/2;
      const fraction=(centers[i]-(a[1]+b[1])/2)/mean;
      const slope=(b[1]-a[1]+fraction*(right-left))/span;
      // Limit horizontal compression so the two distant labels stay legible.
      const scaleX=.82;
      const shear=scaleX*slope*sy/sx;
      const depth=scaleX*(left-right)/(mean*span*sx);
      label.style.transform="matrix3d("+scaleX+","+shear+",0,"+depth+",0,1,0,0,0,0,1,0,0,0,0,1)";
    });
  });
  observer.observe(hall);
}

export function fitDoor(svg,entry,index,vanishingPoint) {
  const vertices=apertures[index];
  const left=index<2, sign=left?-1:1;
  const [a,b,c,d]=vertices;
  const top=Math.min(a[1],b[1]), height=Math.max(c[1],d[1])-top;
  const prefix="sage-"+index;
  const fill=key=>"url(#"+prefix+key+")";
  const hall=svg.closest(".hall");
  const spill=document.createElementNS(ns,"svg");
  spill.setAttribute("class","door-spill");
  spill.setAttribute("aria-hidden","true");
  spill.setAttribute("viewBox","0 0 2576 1449");
  spill.setAttribute("preserveAspectRatio","none");
  const reach=left ? 1 : -1;
  const length=height*.57;
  const end=p=>[p[0]+reach*length*1.35,p[1]+length];
  spill.innerHTML=`<defs>
    <linearGradient id="${prefix}-beam" gradientUnits="userSpaceOnUse" x1="${d[0]}" y1="${d[1]}" x2="${d[0]+reach*length*.4}" y2="${d[1]+length*.68}">
      <stop stop-color="#ffd993" stop-opacity=".58"/>
      <stop offset=".43" stop-color="#ffc581" stop-opacity=".25"/>
      <stop offset="1" stop-color="#f6b76d" stop-opacity="0"/>
    </linearGradient>
  </defs>
  <polygon points="${points([d,c,end(c),end(d)])}" fill="${fill("-beam")}"/>`;
  hall.append(spill);
  const aperture=document.createElementNS(ns,"g");
  aperture.setAttribute("class","door-interior");
  aperture.setAttribute("aria-hidden","true");
  // The horizon stays level across the four windows. Each opening sees a
  // different part of the reception room, at a second depth behind the jamb.
  const crop=[.31,.7,.22,.65][index];
  const scale=height*1.06;
  aperture.innerHTML=`
    <defs>
      <clipPath id="${prefix}-cut"><polygon points="${points(vertices)}"/></clipPath>
      ${gradient(prefix+"-shade",[[0,"#100e0b",.84],[.12,"#261506",.28],[.42,"#451f05",.05],[.86,"#391c0c",.22],[1,"#140f0b",.82]])}
      ${gradient(prefix+"-lintel",[[0,"#070705",.96],[.22,"#211409",.05],[.75,"#ffcc83",.04],[1,"#36200a",.52]],true)}
      ${gradient(prefix+"-frame",[[0,"#130f0c"],[.27,"#4a3926"],[.42,"#bc8d53"],[.57,"#f0cc8e"],[.66,"#6e5336"],[1,"#291e14"]])}
      ${gradient(prefix+"-metal",[[0,"#43301b"],[.06,"#fad798"],[.3,"#976336"],[.72,"#55351e"],[.96,"#f7dfa8"],[1,"#442611"]])}
      ${gradient(prefix+"-panel",[[0,"#100f0e"],[.21,"#2b2925"],[.5,"#3c3830"],[.86,"#231f1a"],[1,"#101213"]])}
      ${gradient(prefix+"-sheen",[[0,"#000",.72],[.18,"#ffcb88",.12],[.42,"#ffdcb6",.03],[.83,"#000",.26],[1,"#050302",.83]],true)}
    </defs>
    <g clip-path="${fill("-cut")}">
      <image href="${room.href}" x="${(a[0]+b[0])/2-scale*2/3*crop}" y="${top-height*.03}"
        width="${scale*2/3}" height="${scale}" preserveAspectRatio="xMidYMid slice"/>
      <polygon points="${points(vertices)}" fill="${fill("-shade")}"/>
      <polygon points="${points(vertices)}" fill="${fill("-lintel")}"/>
      <polygon points="${points([a,b,between(b,c,.044),between(a,d,.066)])}" fill="#1a1510" opacity=".96"/>
      <polygon points="${points([a,between(a,b,.055),between(d,c,.055),d])}" fill="${fill("-frame")}"/>
      <polygon points="${points([b,between(b,a,.055),between(c,d,.055),c])}" fill="${fill("-frame")}"/>
      <polygon points="${points([d,c,between(c,b,.023),between(d,a,.022)])}" fill="#302517"/>
      <path d="M${d} L${c}" stroke="#ffddaa" stroke-width="9"/>
      <polygon class="cast" fill="#0e0a07" opacity=".48" style="filter:blur(9px)"/>
      <polygon class="panel-face" fill="${fill("-panel")}" stroke="#100f0d" stroke-width="3"/>
      <polygon class="panel-gloss" fill="${fill("-sheen")}"/>
      <polygon class="inlay" fill="none" stroke="#ab9168" stroke-opacity=".55" stroke-width="2"/>
      <polygon class="edge" fill="${fill("-metal")}" stroke="#352411" stroke-width="1.5"/>
      <path class="rim" stroke="#ffdfaa" stroke-width="2.4" />
      <path class="pull-shadow" stroke="#100d09" stroke-width="10" stroke-linecap="round"/>
      <path class="pull" stroke="#d3ad71" stroke-width="5" stroke-linecap="round"/>
    </g>`;
  svg.append(entry,aperture);
  const mesh=Object.fromEntries(Array.from(aperture.querySelectorAll("[class]"),el=>[el.getAttribute("class"),el]));
  const [cx,cy]=vanishingPoint;
  const fixed=left?1:0, free=1-fixed;
  const hinge=vertices[fixed], foot=vertices[3-fixed];
  const span=b[0]-a[0];
  const distance=Math.abs((vertices[free][0]-cx)/(hinge[0]-cx));
  const width=span*.72;
  const thickness=span*.056;
  function redraw(angle) {
    const depth=distance-(distance-1)*Math.cos(angle);
    const reach=Math.abs(vertices[free][0]-cx)+width*Math.sin(angle);
    const x=cx+sign*reach/depth;
    const project=k=>[x,cy+(vertices[k][1]-cy)/depth];
    const head=project(free), base=project(3-free);
    const dx=sign*thickness*Math.sin(angle)/depth;
    const lip=[x+dx,head[1]+Math.abs(dx)*.27];
    const toe=[x+dx,base[1]-Math.abs(dx)*.2];
    const quad=points([hinge,head,base,foot]);
    mesh["panel-face"].setAttribute("points",quad);
    mesh["panel-gloss"].setAttribute("points",quad);
    mesh.cast.setAttribute("points",quad);
    mesh.cast.setAttribute("transform","translate("+dx*2.8+" 0)");
    mesh.edge.setAttribute("points",points([head,lip,toe,base]));
    mesh.rim.setAttribute("d","M"+lip+" L"+toe);
    const point=(u,v)=>between(between(hinge,head,u),between(foot,base,u),v);
    mesh.inlay.setAttribute("points",points([point(.12,.034),point(.88,.034),point(.88,.966),point(.12,.966)]));
    const pull="M"+point(.76,.44)+" L"+point(.76,.59);
    mesh.pull.setAttribute("d",pull);
    mesh["pull-shadow"].setAttribute("d",pull);
    mesh["pull-shadow"].setAttribute("transform","translate("+(-sign*2)+" 3)");
    aperture.style.opacity=Math.min(1,angle*3);
    spill.style.opacity=Math.max(0,(angle-.78)/1.14);
  }
  let angle=0, frame;
  const reduced=matchMedia("(prefers-reduced-motion: reduce)");
  new MutationObserver(()=>{
    cancelAnimationFrame(frame);
    const start=performance.now(), initial=angle;
    const target=entry.getAttribute("aria-expanded")==="true"?1.92:0;
    function step(now) {
      const u=reduced.matches ? 1 : Math.max(0,Math.min(1,(now-start)/650));
      angle=initial+(target-initial)*u*u*(3-2*u);
      redraw(angle);
      if (u<1) frame=requestAnimationFrame(step);
    }
    frame=requestAnimationFrame(step);
  }).observe(entry,{attributes:true,attributeFilter:["aria-expanded"]});
}
