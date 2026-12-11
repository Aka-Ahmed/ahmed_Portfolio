/* ============ EDIT YOUR PROJECTS HERE ============
   image: path to a screenshot, e.g. "projects/cms.png"
   video: path to a short video, e.g. "projects/cms-demo.mp4" (leave "" if none)
   Put the files in the "projects" folder next to this file. */
const PROJECTS = [
  {
    title: "Custom PC Builder",
    description: "Build, Benchmark, and Buy: The ultimate destination for PC enthusiasts to shop top-tier hardware and design custom rigs with real-time game FPS estimates, wattage calculations, and instant cost breakdowns.",
    tags: ["HTML", "CSS", "JS"],
    image: "projects/MainPage.png",
    video: "projects/videos/video.mp4",
    code: "", live: ""
  }
  
];
/* ================================================ */

const grid = document.getElementById("projectGrid");
const tabs = document.querySelectorAll(".media-tab");
let activeView = "images";

function el(tag, props = {}, ...kids) {
  const n = Object.assign(document.createElement(tag), props);
  kids.forEach(k => n.append(k));
  return n;
}

function projectImages(p) {
  if (Array.isArray(p.images)) return p.images.filter(Boolean);
  return p.image ? [p.image] : [];
}

function renderProject(p, view) {
  const media = el("div", { className: "media" });

  if (view === "images") {
    const images = projectImages(p);
    if (!images.length) return null;

    let index = 0;
    const img = el("img", {
      src: images[0],
      alt: p.title + " screenshot 1",
      loading: "lazy"
    });
    media.append(img);

    if (images.length > 1) {
      const previous = el("button", {
        className: "gallery-arrow previous",
        type: "button",
        textContent: "‹",
        "aria-label": "Previous image"
      });
      const next = el("button", {
        className: "gallery-arrow next",
        type: "button",
        textContent: "›",
        "aria-label": "Next image"
      });
      const count = el("span", {
        className: "gallery-count",
        textContent: `1 / ${images.length}`
      });

      function showImage(newIndex) {
        index = (newIndex + images.length) % images.length;
        img.src = images[index];
        img.alt = `${p.title} screenshot ${index + 1}`;
        count.textContent = `${index + 1} / ${images.length}`;
      }

      previous.addEventListener("click", () => showImage(index - 1));
      next.addEventListener("click", () => showImage(index + 1));
      media.append(previous, next, count);
    }
  } else {
    if (!p.video) return null;
    const video = el("video", {
      controls: true,
      preload: "metadata",
      playsInline: true
    });
    video.src = p.video;
    video.setAttribute("aria-label", p.title + " project video");
    media.append(video);
  }

  const links = el("div", { className: "links" });
  if (p.code) links.append(el("a", { href: p.code, target: "_blank", rel: "noopener", textContent: "Code" }));
  if (p.live) links.append(el("a", { href: p.live, target: "_blank", rel: "noopener", textContent: "Live demo" }));

  const tags = el("div", { className: "tags" }, ...(p.tags || []).map(t => el("span", { textContent: t })));
  const body = el("div", { className: "pbody" },
    el("h3", { textContent: p.title }),
    el("p", { textContent: p.description }),
    tags);
  if (links.children.length) body.insertBefore(links, tags);

  return el("article", { className: "project" }, media, body);
}

function renderProjects() {
  grid.replaceChildren();
  let count = 0;

  PROJECTS.forEach(project => {
    const card = renderProject(project, activeView);
    if (card) {
      grid.append(card);
      count++;
    }
  });

  if (!count) {
    grid.append(el("p", {
      className: "empty-state",
      textContent: activeView === "images"
        ? "No project screenshots added yet."
        : "No project videos added yet."
    }));
  }
}

tabs.forEach(tab => {
  tab.addEventListener("click", () => {
    activeView = tab.dataset.view;
    tabs.forEach(item => {
      const selected = item === tab;
      item.classList.toggle("active", selected);
      item.setAttribute("aria-selected", String(selected));
    });
    renderProjects();
  });
});

renderProjects();

// Portfolio Photo Display
const photo = document.getElementById("photo");

photo.onerror = () => {
    console.log("Image not found!");
}; 

document.getElementById("yr").textContent = new Date().getFullYear();
