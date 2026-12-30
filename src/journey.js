import { closeCard } from "./ui.js";
import { flight, clamp } from "./flight.js";

export function journey(scenes) {
  const nav = document.querySelector(".journey-indicator");
  const cue = document.querySelector(".scroll-cue");
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const nodes = scenes.map(scene => {
    const node = document.createElement("a");
    node.className = "journey-node";
    node.href = "#" + scene.id;
    node.setAttribute("aria-label", scene.getAttribute("aria-label") || "Inicio");
    nav.append(node);
    return node;
  });
  let active = -1;
  const camera = flight(scenes);
  let previousY = scrollY, direction = 1;
  let stops, position, frame, last, idle, route;
  function measure() {
    stops = scenes.map(scene => scene.offsetTop);
    position = scrollY;
    schedule();
  }
  function segment(y) {
    const i = Math.max(0,stops.findLastIndex(top => top<=y));
    const span = stops[i+1]-stops[i];
    const local = span ? clamp((y-stops[i])/span) : 0;
    // First comes a camera move within the project, then its connector.
    const hold = reduced.matches || !i ? 0 : .44;
    const move = hold ? clamp(local / hold) : 0;
    const link = clamp((local-hold)/(1-hold));
    return {i,move,link};
  }
  function paint(now) {
    frame = 0;
    const dt = Math.min(64,now-last || 16);
    last = now;
    if (route) {
      const t = clamp((now-route.start)/route.duration);
      const u = t*t*(3-2*t);
      position = route.from + (route.to-route.from)*u;
      scrollTo({top:position,behavior:"instant"});
      if (t===1) route = null;
    } else {
      position += (scrollY-position)*(reduced.matches ? 1 : 1-Math.exp(-dt/95));
      if (Math.abs(scrollY-position)<.5) position=scrollY;
    }
    const {i,move,link} = segment(position);
    const current = link>=.5 ? i+1 : i;
    const covered = !reduced.matches && link>.22 && link<.8;
    document.body.classList.toggle("in-flight",covered);
    if (active !== current) {
      closeCard(false);
      document.querySelector("#contact:popover-open")?.hidePopover();
      active = current;
      document.body.dataset.scene = scenes[current].id;
      nodes.forEach((node, index) => {
        node.classList.toggle("is-active", index === current);
        if (index === current) node.setAttribute("aria-current", "step");
        else node.removeAttribute("aria-current");
        scenes[index].inert = index !== current;
      });
      cue.href = nodes[(current + 1) % nodes.length].href;
      cue.setAttribute("aria-label", current === nodes.length - 1 ? "Volver al inicio" : "Siguiente escena");
    }

    if (link>.12 && link<.88) closeCard(false);
    camera(i,move,link,reduced.matches);
    if (route || position!==scrollY) schedule();
  }
  function schedule() {
    if (!frame) frame = requestAnimationFrame(paint);
  }
  function glide(to, duration) {
    clearTimeout(idle);
    if (reduced.matches) {
      scrollTo({top:to,behavior:"instant"});
      schedule();
      return;
    }
    route = {from:position,to,start:performance.now(),duration};
    schedule();
  }
  function interrupt() {
    route = null;
    clearTimeout(idle);
  }
  function settle() {
    const {i,link}=segment(scrollY);
    if (!link || link>.999 || reduced.matches || route) return;
    // Only settle inside connectors. A visitor can pause anywhere in a project.
    if (link<.035 || link>.965) return;
    const forward = direction > 0;
    const end = forward ? stops[i+1] : stops[i]+(i ? .44 : 0)*(stops[i+1]-stops[i]);
    glide(end, Math.max(340,Math.abs(end-position)/innerHeight*950));
  }
  document.addEventListener("click", event=>{
    const detail = event.target.closest(".case-link");
    if (detail && !event.ctrlKey && !event.metaKey && !event.shiftKey) {
      const id = detail.dataset.project;
      const scene = document.getElementById(id);
      const progress = clamp((scrollY - scene.offsetTop) / scene.offsetHeight);
      history.replaceState(null,"","#"+id+(progress ? "/"+progress : ""));
      try { sessionStorage.setItem("journey:"+id, String(progress)); } catch {}
      return;
    }
    const a = event.target.closest('a[href^="#"]');
    if (!a || event.defaultPrevented || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    measure();
    const index = a.hash==="#proyectos" ? 1 : scenes.findIndex(s=>s.id===a.hash.slice(1));
    if (index<0) return;
    event.preventDefault();
    closeCard(false);
    if (location.hash!==a.hash) history.pushState(null,"",a.hash);
    const distance = Math.abs(stops[index]-position)/innerHeight;
    glide(stops[index],Math.min(2600,400+distance*725));
  });
  for (const type of ["wheel","pointerdown","keydown","popstate"]) {
    addEventListener(type,interrupt,{passive:true});
  }
  addEventListener("scroll",()=>{
    schedule();
    if (previousY!==scrollY) direction = Math.sign(scrollY-previousY);
    previousY=scrollY;
    if (!route) {
      clearTimeout(idle);
      idle=setTimeout(settle,245);
    }
  },{passive:true});
  addEventListener("resize",measure);
  new ResizeObserver(measure).observe(document.querySelector("main"));
  document.addEventListener("ready",schedule);
  reduced.addEventListener("change",()=>{
    interrupt();
    measure();
    if (active>=0) glide(stops[active],1);
  });
  measure();
  const [initial, offset] = location.hash.slice(1).split("/");
  const target = initial==="proyectos" ? scenes[1] : scenes.find(scene=>scene.id===initial);
  if (target) {
    const progress=Number(offset) || 0;
    position=target.offsetTop+(reduced.matches ? 0 : Math.min(.44,clamp(progress))*target.offsetHeight);
    scrollTo({top:position,behavior:"instant"});
  }
  paint(performance.now());
}
