import { portfolio } from "./portfolio.config.js";
import { mountProject } from "./src/projects.js";
import { journey } from "./src/journey.js";
import { icon } from "./src/ui.js";

const labels = { linkedin: "LinkedIn", github: "GitHub", email: "Correo", cv: "CV" };

function contact(type, caption = "") {
  const value = portfolio.links[type]?.trim();
  const address = value?.replace(/^mailto:/i, "");
  let href;
  if (type === "email") {
    if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(address)) href = "mailto:" + address;
  } else if (value && URL.canParse(value) && /^https?:$/i.test(new URL(value).protocol)) {
    href = value;
  }
  const item = document.createElement(href ? "a" : "button");
  item.className = "access-link";
  item.title = labels[type] + (href ? "" : " · Enlace pendiente");
  item.setAttribute("aria-label", item.title);
  if (href) {
    item.href = href;
    if (type !== "email") {
      item.target = "_blank";
      item.rel = "noopener noreferrer";
    }
  } else item.disabled = true;
  item.innerHTML = icon(type === "email" ? "mail" : type) + caption;
  return item;
}

const menu = document.querySelector("#contact");
menu.append(contact("email", "Contacto"), contact("cv", "CV"));
document.querySelector(".access-links").prepend(contact("linkedin"), contact("github"));
document.querySelector(".destinations").append(...["cv","github","linkedin","email"].map(key => contact(key, labels[key])));

const list = document.querySelector("[data-project-list]");
for (const project of portfolio.projects) {
  const article = document.createElement("article");
  article.id = project.id;
  article.className = "project-item";
  article.setAttribute("aria-label", project.title);
  list.append(article);
  mountProject(article, project);
}
journey([...document.querySelectorAll(".welcome, .project-item")]);
