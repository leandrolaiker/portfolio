// Perspective projection of a moving camera through a procedural 3D corridor.
// Every point is a function of scroll progress, so reversing never seeks a video.
const styles = {
  inicio: [0,"#071426","#8bcfff","#acfadd"],
  mips: [6,"#031b1d","#65cdaa","#36d9e8"],
  "lev-ics":[4,"#0b1019","#36d9e8","#ffcc96"],
  sage:[0,"#090d18","#ffd39a","#a2ceff"]
};

export function passage() {
  const canvas = document.createElement("canvas");
  canvas.className="passage";
  canvas.setAttribute("aria-hidden","true");
  document.body.append(canvas);
  const ctx = canvas.getContext("2d");
  // Low-discrepancy placement keeps the same stars on a reverse flight.
  const stars = Array.from({length:440},(_,i)=>{
    const angle=i*2.399963, r=.26+1.8*((i*.754877)%1);
    return [r*Math.cos(angle),r*Math.sin(angle),i*.56984%1];
  });
  return (id,t)=>{
    const strength = Math.pow(Math.sin(Math.PI*t),3);
    canvas.hidden = strength<.002;
    if (canvas.hidden) return;
    const ratio=Math.min(1.5,devicePixelRatio);
    const w=Math.round(innerWidth*ratio), h=Math.round(innerHeight*ratio);
    if (canvas.width!==w || canvas.height!==h) {
      canvas.width=w;
      canvas.height=h;
    }
    const [sides,night,near,far] = styles[id] || styles.inicio;
    canvas.style.opacity=strength;
    ctx.setTransform(1,0,0,1,0,0);
    ctx.clearRect(0,0,w,h);
    const x = w*(.5+(id==="inicio" ? -.24 : id==="lev-ics" ? .2 : -.05)*Math.pow(1-t,3));
    const y = h*(.48+(id==="inicio" ? .18 : -.05)*(1-t));
    ctx.translate(x,y);
    const haze=ctx.createRadialGradient(0,0,0,0,0,h*.92);
    haze.addColorStop(0,far+"55");
    haze.addColorStop(.22,night+"f2");
    haze.addColorStop(1,night+"bb");
    ctx.fillStyle=haze;
    ctx.fillRect(-x,-y,w,h);
    ctx.rotate((t-.5)*(sides===4 ? .26 : .85));
    ctx.globalCompositeOperation="lighter";
    for (const [px,py,seed] of stars) {
      const z=.04+((seed+3-2*t)%1)*4;
      const k=h*.78/z;
      ctx.strokeStyle=seed>.5 ? near : far;
      ctx.globalAlpha=Math.min(.86,.12+1/(z*z*4));
      ctx.lineWidth=ratio*(.5+seed*1.35);
      const tail=1-.15*strength/(z+.25);
      ctx.beginPath();
      ctx.moveTo(px*k*tail,py*k*tail);
      ctx.lineTo(px*k,py*k);
      ctx.stroke();
    }
    // Nested cross sections echo the hexagonal network and the hall's door frames.
    for (let i=0;i<16;i++) {
      const z=.12+((i+16-13*t)%16)*.31;
      const r=h*.51/z;
      ctx.strokeStyle=z<1.8 ? near : far;
      ctx.globalAlpha=(sides ? .48 : .18)*Math.min(1,1/z);
      ctx.lineWidth=ratio*Math.max(.6,2.2/z);
      ctx.beginPath();
      if (sides===4) ctx.rect(-r*1.35,-r,r*2.7,2*r);
      else if (sides===6) {
        for (let j=0;j<=6;j++) {
          const angle=Math.PI*j/3+z*.16;
          ctx.lineTo(Math.cos(angle)*r,Math.sin(angle)*r);
        }
      } else ctx.arc(0,0,r,1.3*z,1.3*z+3.8);
      ctx.stroke();
    }
    ctx.globalAlpha=1;
    ctx.globalCompositeOperation="source-over";
  };
}
