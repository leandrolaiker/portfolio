import { passage } from "./passage.js";

export const clamp = n => Math.max(0,Math.min(1,n));
const smooth = t => t*t*(3-2*t);
const ramp = (t,a,b) => smooth(clamp((t-a)/(b-a)));

function style(root,selector,transform) {
  const el = root.querySelector(selector);
  if (el) el.style.transform = transform;
}

// The same pose is evaluated on the way in and on the way back.
// a = approach remaining, m = local camera path, b = departure.
const paths = {
  inicio(world,a,m,b) {
    world.style.transform = "scale("+(1+3.2*b*b)+")";
    world.style.transformOrigin = "24% 69%";
    world.querySelector(".hero-copy").style.visibility = b>.55 ? "hidden" : "";
    world.querySelector(".hero-copy").style.setProperty("translate","0 "+(-30*b)+"vh");
  },
  mips(world,a,m,b) {
    const tilt = Math.sin(Math.PI*m);
    style(world,".studio","scale("+(1+.1*m+1.3*b)+")");
    style(world,".device","perspective(110vh) translate3d("+(-2.8*tilt+9*b)+"vh,"+
      (12*a-3*m+7*b)+"vh,"+(-90*a+15*m+81*b)+"vh) rotateY("+
      (-54*a+16*tilt-12*b)+"deg) rotateZ("+(8*a-4*m)+"deg)");
    style(world,".orbits","perspective(100vh) rotateX("+(64-36*m)+"deg) rotateY("+
      (24*tilt)+"deg) scale("+(.96-.13*m+2*b)+")");
    style(world,".logo","translateY("+(-20*a-15*b-3*m)+"vh) scale("+(1-.18*m)+")");
  },
  "lev-ics"(world,a,m,b) {
    const wave = Math.sin(Math.PI*m);
    style(world,".network","perspective(115vh) translate3d("+(1.5*m-24*b)+"vw,"+
      (4*a-4*b)+"vh,"+(12*m+83*b)+"vh) rotateY("+(-23*a+7*wave)+"deg) rotateX("+(12*a-3*wave)+"deg)");
    style(world,".network .logo","translate3d("+(-15*a+6*wave-32*b)+"vw,"+
      (-8*a+7*m)+"vh,0) scale("+(1+.22*m)+")");
    style(world,"#silueta-industrial","translateX("+(90*m)+"px)");
  },
  sage(world,a,m,b) {
    const hall = world.querySelector(".hall");
    if (!hall?.project) return;
    hall.project(.016*m+.227*b);
    hall.style.transform = "scale("+(1+1.9*a+2.1*b)+")";
    hall.style.setProperty("--light",Math.sin(m*Math.PI));
  },
  cierre(world,a) {
    world.style.transform = "scale("+(1+1.7*a)+")";
    world.style.transformOrigin="50% 66%";
  }
};

export function flight(scenes) {
  const draw = passage();
  return (index,move,link,reduced) => {
    const mix = reduced ? Math.round(link) : ramp(link,.39,.63);
    const arrive = reduced ? 0 : 1-ramp(link,.4,1);
    const leave = reduced ? 0 : ramp(link,0,.68);
    scenes.forEach((scene,i)=>{
      const layer = scene.firstElementChild;
      const incoming = i===index+1;
      const hidden = incoming ? mix===0 : i!==index || mix===1;
      if (layer.hidden!==hidden) layer.hidden=hidden;
      if (hidden) return;
      layer.style.opacity = incoming ? mix : 1;
      layer.style.setProperty("--depth",incoming ? arrive : leave);
      paths[scene.id]?.(layer,incoming?arrive:0,incoming?0:move,incoming?0:leave);
    });
    draw(scenes[index].id,reduced ? 0 : link);
  };
}
