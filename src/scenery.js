import { fitDoor, projectSigns } from "./doors.js";

// Calibrated in the original 2576 × 1449 image. All coordinates are
// relative to the vanishing point, including interaction geometry.
const cx = 1211, cy = 681;
const origin = cx / 25.76 + "% " + cy / 14.49 + "%";

export function buildHall(hall) {
  const source = hall.querySelector("img");
  const logo = hall.querySelector(".logo");
  const svg = hall.querySelector("svg");
  const labels = hall.querySelectorAll(".inscription");
  const doors = svg.querySelectorAll("polygon");
  const planes = [];
  const corners = [[794,392],[1610,392],[1610,946],[794,946]];
  // Extend the four corner rays beyond the texture to meet the image boundary.
  const extend = ([x,y]) => [cx + 5*(x-cx), cy + 5*(y-cy)];
  function face(name, vertices, axis, edge) {
    const surface = document.createElement("div");
    surface.className = "plane " + name;
    surface.style.transformOrigin = origin;
    surface.style.clipPath = "polygon(" + vertices.map(([x,y]) =>
      x / 25.76 + "% " + y / 14.49 + "%").join(",") + ")";
    surface.append(source.cloneNode());
    hall.append(surface);
    planes.push({surface, axis, edge});
    return surface;
  }
  ["ceiling","right","floor","left"].forEach((name,i) => {
    const a = corners[i], b = corners[(i+1)%4];
    const plane = face(name,[a,b,extend(b),extend(a)],i%2 ? "x":"y",i%2 ? a[0]-cx : a[1]-cy);
    if (i%2) {
      const hit = svg.cloneNode(false);
      hit.setAttribute("aria-label", i===3 ? "Puertas de la izquierda" : "Puertas de la derecha");
      hit.setAttribute("fill","transparent");
      plane.append(hit);
      for (const n of i===3 ? [0,1] : [2,3]) {
        fitDoor(hit,doors[n],n,[cx,cy]);
        plane.append(labels[n]);
      }
    }
  });
  face("back",corners,"z",1).append(logo);
  hall.append(hall.querySelector(".right"));
  for (const spill of hall.querySelectorAll(".door-spill")) {
    spill.style.transformOrigin=origin;
    hall.append(spill);
    planes.push({surface:spill,axis:"y",edge:corners[2][1]-cy});
  }
  svg.remove();
  // Inverse depth of each wall is linear along its axis. Project a
  // forward camera translation with w = 1 - travel / depth.
  hall.project = travel => {
    const ratio = 2576 / hall.clientWidth;
    for (const {surface,axis,edge} of planes) {
      const k = -travel * ratio / edge;
      surface.style.transform = "matrix3d(1,0,0," + (axis==="x"?k:0) +
        ",0,1,0," + (axis==="y"?k:0) + ",0,0,1,0,0,0,0," + (axis==="z"?1-travel:1) + ")";
    }
    source.style.transformOrigin = origin;
    source.style.transform = "scale(" + 1/(1-travel) + ")";
  };
  projectSigns(hall,labels);
  hall.project(0);
  hall.dispatchEvent(new Event("ready",{bubbles:true}));
}

export function energize(world) {
  const network = world.querySelector(".network svg");
  if (network) {
    // Each pulse uses a real segment in the supplied network.
    const paths = document.createElementNS(network.namespaceURI,"g");
    paths.classList.add("traffic");
    network.querySelectorAll("line").forEach((line,i) => {
      if (i%3) return;
      const trace = line.cloneNode();
      trace.removeAttribute("stroke-opacity");
      trace.setAttribute("pathLength","100");
      trace.style.animationDelay = -i*.37+"s";
      paths.append(trace);
    });
    network.insertBefore(paths,network.querySelector(".infected"));
  } else {
    const orbit = document.createElement("div");
    orbit.className = "orbits";
    orbit.setAttribute("aria-hidden","true");
    for (let i=0;i<3;i++) orbit.append(document.createElement("div"));
    world.insertBefore(orbit,world.querySelector(".device"));
  }
}
