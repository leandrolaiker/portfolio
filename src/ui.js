export const sections = ["Resumen", "Contexto", "Tecnologías", "Conocimientos"];
export const mask = path => '<i aria-hidden="true" style="--icon:url(' + new URL('../assets/' + path + '.svg', import.meta.url).href + ')"></i>';
export const icon = key => mask("global/icons/icon-" + key);

const names = {
  "C++":"cpp", "VMware Workstation":"vmware-workstation", "Kaspersky ICS":"kaspersky",
  "Next.js":"nextjs", "Tailwind CSS":"tailwindcss", "Nomic Embeddings":"nomic", "Pocket TTS":"pocket-tts"
};
export function tech(name) {
  const key = names[name] || name.toLowerCase();
  return '<li class="' + key + '">' + mask("global/icons/tech-" + key) + name + '</li>';
}

function paragraph(text) {
  return text ? "<p>" + text + "</p>" : "";
}

// Pending destinations never produce a dead link or a placeholder URL.
function projectLink(value, name, glyph) {
  if (!value || !URL.canParse(value)) return "";
  const url = new URL(value);
  if (!["http:", "https:"].includes(url.protocol)) return "";
  return '<a href="' + url.href + '" target="_blank" rel="noopener noreferrer">' +
    icon(glyph) + name + icon("arrow-up-right") + "</a>";
}

export function sectionName(project,index) {
  return index===0 && project.summaryTitle ? project.summaryTitle : sections[index];
}

function roleMap(roles) {
  if (!roles?.length) return "";
  return '<dl class="role-map" aria-label="Tecnologías por función">' +
    roles.map(({label,tools}) => '<div><dt>' + label + '</dt><dd><ul>' +
      tools.map(tech).join("") + '</ul></dd></div>').join("") + '</dl>';
}

export function caseLink(p) {
  return p.page ? '<a class="case-link" data-project="' + p.id + '" href="./' + p.page + '">Explorar ' +
    p.title + icon("arrow-right") + '</a>' : "";
}

function content(p, index) {
  switch (index) {
    case 0: {
      const link = projectLink(p.github,"Ver en GitHub","github") +
        projectLink(p.url,"Visitar proyecto","globe");
      return '<small>' + p.discipline + '</small>' + paragraph(p.description) + paragraph(p.detail) + link + caseLink(p);
    }
    case 1: return paragraph(p.context) + paragraph(p.contextDetail) + roleMap(p.roles);
    case 2: return paragraph(p.stackNote) + '<ul class="tech">' + p.technologies.map(tech).join("") + '</ul>';
    case 3: return '<ul class="lessons">' + (p.leadership || []).map(text =>
      '<li class="lead"><strong>' + text + '</strong></li>').join("") + p.knowledge.map(text => {
      const [topic,detail] = text.split(" · ");
      return "<li>" + (detail ? "<strong>" + topic + "</strong> " + detail : text) + "</li>";
    }).join("") + '</ul>';
  }
}

let opened;
export function closeCard(restore = true) {
  if (!opened) return;
  const { trigger, panel } = opened;
  opened = null;
  panel.remove();
  trigger.setAttribute("aria-expanded", "false");
  if (restore) trigger.focus({preventScroll:true});
}

export function bind(world, project, trigger, index, heading = "") {
  const label = sectionName(project,index);
  trigger.setAttribute("aria-label", label);
  trigger.setAttribute("aria-expanded", "false");
  if (trigger.tagName !== "BUTTON") {
    trigger.setAttribute("role", "button");
    trigger.setAttribute("tabindex", "0");
    trigger.addEventListener("keydown", event => {
      if (["Enter"," "].includes(event.key)) {
        event.preventDefault();
        trigger.dispatchEvent(new MouseEvent("click", {bubbles:true}));
      }
    });
  }
  trigger.addEventListener("click", () => {
    const same = opened?.trigger === trigger;
    closeCard(false);
    if (same) return;
    const panel = document.createElement("aside");
    panel.className = "card slot-" + index;
    panel.setAttribute("aria-label", project.title + " · " + label);
    panel.innerHTML = '<header>' + heading.replace("{title}",label) +
      (!heading.includes("{title}") ? '<h3>' + label + '</h3>' : "") +
      '<button aria-label="Cerrar">' + icon("close") + '</button></header><div class="body">' +
      content(project,index) + '</div>';
    world.append(panel);
    opened = { trigger, panel };
    trigger.setAttribute("aria-expanded","true");
    const close = panel.querySelector('[aria-label="Cerrar"]');
    close.onclick = () => closeCard();
    const min = panel.querySelector('[aria-label="Minimizar"]');
    if (min) min.onclick = () => {
      const compact = panel.classList.toggle("compact");
      min.setAttribute("aria-label", compact ? "Restaurar" : "Minimizar");
      min.innerHTML = icon(compact ? "plus" : "minimize");
    };
    close.focus({preventScroll:true});
  });
}
document.addEventListener("keydown", event => {
  if (event.key === "Escape" && !document.querySelector(":popover-open")) closeCard();
});
document.addEventListener("pointerdown", event => {
  if (!event.target.closest(".card, [aria-expanded]")) closeCard(false);
});
