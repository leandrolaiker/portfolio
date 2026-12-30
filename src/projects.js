import { instrument, terminal, foliage } from "./atmosphere.js";
import { buildHall, energize } from "./scenery.js";
import { bind, mask, sections, sectionName, caseLink, icon } from "./ui.js";

const folder = id => "./assets/projects/" + id + "/images/" + id + "-";
const glyph = (id, name) => mask("projects/" + id + "/icons/" + name);
const logo = p => '<img class="logo" alt="' + p.title + '" src="' + folder(p.id) + 'logo.svg">';

function mips(world, project) {
  const path = folder(project.id);
  world.innerHTML = '<img class="studio" alt="" src="' + path + 'studio-background.jpg">' +
    logo(project) + '<div class="device"><div class="render"><img alt="Muñequera MIPS" src="' +
    path + 'device-hero.webp"><div class="display"></div></div></div>';
  const device = world.querySelector(".device");
  const render = device.firstElementChild;
  new ResizeObserver(([entry]) => {
    render.style.transform = "scale(" + entry.contentRect.width / 1173 + ")";
  }).observe(device);
  const metrics = [["bpm","Pulso","BPM"],["spo2","Oxígeno","SpO₂"],["temp","Temperatura","°C"],["uv","Radiación","UV"]];
  metrics.forEach(([key,name,unit],i) => {
    const button = document.createElement("button");
    button.innerHTML = glyph(project.id,"mips-metric-" + key) + '<strong>' + unit + '</strong><span>' + name + '</span>';
    button.title = sections[i];
    world.querySelector(".display").append(button);
    bind(world,project,button,i);
    button.setAttribute("aria-label", name + " · " + sections[i]);
  });
  instrument(world,device,render);
  energize(world);
  return "Seleccioná una medición";
}

async function svg(path) {
  const response = await fetch(path);
  if (!response.ok) throw Error(path);
  const root = new DOMParser().parseFromString(await response.text(),"image/svg+xml").documentElement;
  if (root.localName !== "svg") throw Error(path);
  root.setAttribute("role","group");
  return document.importNode(root,true);
}

async function lev(world, project) {
  const network = await svg(folder(project.id) + "network-background.svg");
  world.innerHTML = '<div class="network">' + logo(project) + '</div>';
  world.firstElementChild.prepend(network);
  const labels = ["SYSTEM INFORMATION","LAB ARCHIVE","LEV-ICS // PROJECT MODULE","PROJECT MODULE"];
  const keys = ["summary","context","tech","knowledge"];
  [[330,540],[1139,297],[817,757],[1397,595]].forEach(([x,y],i) => {
    const node = document.createElementNS(network.namespaceURI,"g");
    node.setAttribute("transform","translate(" + x + " " + y + ")");
    node.classList.add("infected");
    node.innerHTML = '<circle r="26" fill="url(#gRed)"/><circle r="4.5" fill="#E5484D"/>' +
      '<circle r="36" fill="transparent"/><text text-anchor="middle" y="-34">' + sections[i] + '</text>';
    network.append(node);
    bind(world,project,node,i,glyph(project.id,"lev-window-" + keys[i]) +
      '<h3>{title}</h3><small>' + labels[i] + '</small><button aria-label="Minimizar">' + icon("minimize") + '</button>');
  });
  energize(world);
  terminal(world);
  return "Seleccioná un nodo rojo";
}

async function sage(world, project) {
  const path = folder(project.id);
  const doors = await svg(path + "hallway-doors.svg");
  world.innerHTML = '<div class="hall"><img alt="" src="' + path + 'hallway-background.jpg">' +
    '<img class="logo" alt="SAGE" src="' + path + 'logo-light.svg"></div>';
  const hall = world.firstElementChild;
  hall.append(doors);
  const keys = ["cube","team","gear","book"];
  doors.querySelectorAll("polygon").forEach((door,i) => {
    const anchor = doors.querySelector("#anchor-0" + (i+1));
    const label = document.createElement("div");
    label.className = "inscription";
    label.setAttribute("aria-hidden","true");
    label.style.left = anchor.getAttribute("cx") / 25.76 + "%";
    label.style.top = anchor.getAttribute("cy") / 14.49 + "%";
    label.style.fontSize = 3.1 * anchor.dataset.scale + "cqw";
    label.innerHTML = '0' + (i+1) + glyph(project.id,"sage-door-" + keys[i]) + '<span>' + sectionName(project,i) + '</span>';
    hall.append(label);
    bind(world,project,door,i,'<div class="brand"><img alt="" src="' + path + 'symbol.svg"> SAGE</div>' +
      '<h3>0' + (i+1) + ' — {title}</h3>');
  });
  buildHall(hall);
  foliage(hall);
  return "Seleccioná una puerta";
}

function standard(world, project) {
  world.innerHTML = "<h2>" + project.title + "</h2>";
  sections.forEach((name,i) => {
    const button = document.createElement("button");
    button.textContent = name;
    world.append(button);
    bind(world,project,button,i);
  });
}

const renderers = new Map([["mips",mips],["lev-ics",lev],["sage",sage]]);
export async function mountProject(article, project) {
  const world = document.createElement("div");
  world.className = "world";
  article.append(world);
  try {
    const hint = await (renderers.get(project.id) || standard)(world,project);
    if (hint) world.insertAdjacentHTML("beforeend",'<div class="hint">' + hint + caseLink(project) + '</div>');
  } catch (error) {
    console.error(error);
    standard(world,project);
  }
}
