const projects = {
  design: [
    {
      title: "Non-Planar Robotic 3D Printing",
      image: "assets/design/printing.webp",
      alt: "A branching printed column supporting a translucent lattice, lit from behind.",
      text: "When a printed column forks, the nozzle has to choose which branch to follow. I used a graph algorithm to plan continuous paths across curved layers, then tested them in clay and PETG.",
      url: "projects/non-planar-printing.html"
    },
    {
      title: "Crafting Material Irregularity",
      image: "assets/design/branches.webp",
      alt: "Forked branches joined with wooden pins to form a timber structure.",
      text: "Our team scanned salvaged branches and matched their natural forks to a structural model. I worked on the design, programming, fabrication, and drawings.",
      url: "projects/material-irregularity.html"
    },
    {
      title: "Zip-Bending Wood Structure",
      image: "assets/design/zip.webp",
      alt: "A straight wood strip with a sequence of angled cuts.",
      text: "I programmed a robot to mill pairs of flat wooden strips. The spacing and angles of their interlocking teeth determine the curve that forms when the strips are pressed together.",
      url: "projects/zip-bending.html"
    }
  ],
  research: [
    {
      title: "AstraFlow",
      subtitle: "Dataflow-Oriented Reinforcement Learning for Agentic LLMs",
      category: "NeurIPS 2026",
      clip: "astra",
      alt: "AstraFlow adds and removes rollout workers across regions as training data and model weights move between them.",
      text: "In multi-agent reinforcement learning, one agent may finish a task while another is still collecting data. We separated data collection, routing, and training so different policies can learn at their own pace across compute clusters.",
      url: "https://infini-ai-lab.github.io/astraflow/",
      links: { "Paper": "https://arxiv.org/abs/2605.15565", "Project": "https://infini-ai-lab.github.io/astraflow/", "GitHub": "https://github.com/Infini-AI-Lab/astraflow" }
    },
    {
      title: "Hermit",
      category: "Open source · 2026",
      clip: "hermit",
      alt: "A harness adapter learns from feedback while the underlying agent stays fixed.",
      text: "Hermit lets an AI agent learn from task feedback without changing its underlying model or the software that runs it. The agent learns through a separate, reusable plug-in called a harness adapter.",
      url: "https://infini-ai-lab.github.io/hermit/",
      links: { "GitHub": "https://github.com/Infini-AI-Lab/hermit", "Documentation": "https://infini-ai-lab.github.io/hermit/docs/" }
    },
    {
      title: "ServeLearnBench",
      subtitle: "How Well Can Agents Self-Improve from Serving Experience?",
      category: "ICLR 2027",
      clip: "serve",
      alt: "An agent uses feedback from past tasks to infer a hidden policy that changes over time.",
      text: "Can an agent pick up a refund policy from customer interactions and notice when it changes? We tested how agents learn unwritten rules across 7,718 tasks in retail, banking, and sales.",
      url: "https://infini-ai-lab.github.io/ServeLearnBench/",
      links: { "Paper": "https://arxiv.org/abs/2610.07792", "Benchmark": "https://infini-ai-lab.github.io/ServeLearnBench/", "GitHub": "https://github.com/Infini-AI-Lab/ServeLearnBench" }
    },
    {
      title: "AI Battle Arena",
      category: "Open source · 2026",
      image: "assets/research/poker.png",
      alt: "A poker experiment comparing how often language models bet at different hand strengths.",
      text: "A strong reasoner can still be a predictable opponent. We compared how language models bluff, react to rivals, and plan ahead in games including poker, Gomoku, and Colonel Blotto.",
      url: "https://aibattlearena.com/",
      links: { "Results": "https://aibattlearena.com/", "GitHub": "https://github.com/Infini-AI-Lab/aibattle" }
    },
    {
      title: "BlenderAgent",
      subtitle: "A Blender-Native Agent Framework for Iterative 3D Design",
      category: "Master’s thesis · Carnegie Mellon · 2026",
      clip: "blender",
      alt: "BlenderAgent edits the material and geometry of a house model in a live Blender session.",
      text: "For my computational design thesis, I built an agent that edits a live Blender scene. It writes code, renders the result, and uses the image and the designer’s feedback to decide what to change next.",
      url: "https://codelab.cmu.edu/theses/vibe-blender-a-blender-native-agent-framework-for-iterative-3d-design",
      links: { "Thesis at CMU": "https://codelab.cmu.edu/theses/vibe-blender-a-blender-native-agent-framework-for-iterative-3d-design", "GitHub": "https://github.com/yizhuod/BlenderAgent" }
    }
  ]
};

const reader = document.querySelector("dialog");
const article = reader.querySelector("article");
const label = reader.querySelector(".label");
const dismiss = document.querySelector("#dismiss");
const wide = matchMedia("(min-width: 761px)");
const number = n => String(n + 1).padStart(2, "0");

function openReader(category, heading, content) {
  label.textContent = category;
  article.innerHTML = `<h2 id="detail-title">${heading}</h2>${content}`;
  if (!reader.open) reader.showModal();
  reader.scrollTop = 0;
  dismiss.focus({ preventScroll: true });
}

const external = 'target="_blank" rel="noopener"';

function linkList(links) {
  return Object.entries(links).map(([name, url]) =>
    `<a href="${url}" ${external}>${name}</a>`).join("");
}

const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
function coverMedia(item, index) {
  if (!item.clip) return `<img src="${item.image}" alt="${item.alt}" loading="${index ? "lazy" : "eager"}">`;
  const src = "assets/research/" + item.clip;
  const logo = item.clip === "hermit" ? '<img class="wordmark" src="assets/research/hermit.svg" alt="Hermit">' : "";
  return `${logo}<video muted loop playsinline preload="none" poster="${src}-poster.webp"
    src="${src}.mp4" aria-label="${item.alt}"></video>`;
}

// Avoid loading clips below the fold, and respect a visitor's pause choice.
function addPlayback(entry, item) {
  const clip = entry.querySelector("video");
  const toggle = document.createElement("button");
  toggle.className = "playback";
  entry.querySelector(".cover").append(toggle);
  let visible = false;
  let enabled = !reducedMotion.matches;
  function sync() {
    toggle.setAttribute("aria-label", (enabled ? "Pause " : "Play ") + item.title + " animation");
    toggle.dataset.playing = enabled;
    if (!visible || !enabled || document.hidden) {
      clip.pause();
      return;
    }
    clip.play().catch(error => {
      if (error.name !== "AbortError") {
        enabled = false;
        sync();
      }
    });
  }
  toggle.onclick = () => { enabled = !enabled; sync(); };
  reducedMotion.addEventListener("change", () => { enabled = !reducedMotion.matches; sync(); });
  document.addEventListener("visibilitychange", sync);
  new IntersectionObserver(([record]) => {
    visible = record.isIntersecting;
    sync();
  }).observe(clip);
  sync();
}

// The end of the research list shares a row with the first design study.
for (const [side, items] of Object.entries(projects)) {
  const column = document.getElementById(side);
  const copy = column.querySelector(".copy");
  const opening = document.createElement("div");
  const closing = document.createElement("div");
  opening.className = "opening";
  closing.className = "closing";
  column.append(opening, closing);
  const split = side === "research" ? 3 : 1;

  items.forEach((item, index) => {
    const entry = document.createElement("div");
    entry.className = index === 0 ? "entry featured" : "entry";
    const target = side === "research" ? external : "";
    entry.innerHTML = `
      <div class="cover">
        <a class="visual" href="${item.url}" ${target} tabindex="-1" aria-label="${item.title}">
          ${coverMedia(item, index)}
        </a>
        <h3>
          <a class="caption" href="${item.url}" ${target}>
            <span class="number">${number(index)}</span><span class="line"></span>
            <span class="item-title">${item.title}</span>
          </a>
        </h3>
      </div>
      <div class="summary">
        ${item.category ? `<div class="category">${item.category}</div>` : ""}
        ${item.subtitle ? `<h4>${item.subtitle}</h4>` : ""}
        <p>${item.text}</p>
        ${item.links ? `<div class="resources">${linkList(item.links)}</div>` : ""}
      </div>`;
    if (index === 0) entry.querySelector(".cover").prepend(copy);
    (index < split ? opening : closing).append(entry);
    if (item.clip) addPlayback(entry, item);
  });
}

const topButton = document.createElement("a");
topButton.className = "back";
topButton.textContent = "Back to top";
topButton.href = "#top";
document.querySelector("#design .closing").append(topButton);

const contactEmail = "yzd102356@gmail.com";
const profiles = Object.fromEntries(
  Array.from(document.querySelectorAll("header nav a"), link => [link.textContent.trim(), link.href])
);
document.querySelector("#contact").onclick = () => openReader("Contact", "Get in touch",
  `<p>For questions about my design work, research, or open-source projects, email me or message me on LinkedIn.</p>
  <div class="profiles">
    <a href="mailto:${contactEmail}">${contactEmail}</a>
    ${linkList(profiles)}
  </div>`);
dismiss.onclick = () => reader.close();
reader.addEventListener("click", event => {
  if (event.target !== reader) return;
  const rect = reader.getBoundingClientRect();
  if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) reader.close();
});

// Evaluate a clamped cubic NURBS in homogeneous coordinates (de Boor).
// Interior knots follow the heights of the control points.
function spline(points) {
  const end = points.at(-1)[1];
  const knots = [0, 0, 0, 0, ...points.slice(2, -2).map(p => p[1]), end, end, end, end];
  const nodes = points.map(([x, y, w = 1]) => [x * w, y * w, w]);
  const edge = [];
  for (let i = 3; i < nodes.length; i++) {
    for (let step = 0; step < 32; step++) {
      const t = knots[i] + (knots[i + 1] - knots[i]) * step / 32;
      const d = nodes.slice(i - 3, i + 1);
      for (let r = 1; r <= 3; r++) {
        for (let j = 3; j >= r; j--) {
          const start = knots[i + j - 3];
          const a = (t - start) / (knots[i + j + 1 - r] - start);
          d[j] = d[j].map((v, k) => (1 - a) * d[j - 1][k] + a * v);
        }
      }
      const [x, y, w] = d[3];
      edge.push([x / w, y / w]);
    }
  }
  edge.push(points.at(-1));
  return edge;
}

const design = document.getElementById("design");
const shared = design.querySelector(".opening");

// On phones the sections stack, so the curve runs across the gap between them.
const seam = spline([[0, 0], [0, 25], [8, 50, 1.4], [16, 75], [16, 100]]);
const horizontal = seam.map(([y, x]) => `${x.toFixed(3)}% ${y.toFixed(3)}cqw`);

function fitDivider() {
  if (!wide.matches) {
    design.style.clipPath = `polygon(${horizontal.join(",")}, 100% 100%, 0 100%)`;
    return;
  }
  const bounds = design.getBoundingClientRect();
  const middle = shared.getBoundingClientRect();
  const start = middle.top - bounds.top;
  const end = middle.bottom - bounds.top;
  const height = bounds.height;
  const turn = Math.min(bounds.width * .18, start * .2, middle.height * .35, (height - end) * .22);

  // X is a percentage of the work area. Y follows the two ends of the
  // shared grid row, so neither turn crosses the project text.
  const edge = spline([
    [21.5, 0], [21.5, start * .1], [8, start * .39, 1.25],
    [11, start - 2 * turn], [15, start - turn], [20, start - .6 * turn],
    [41, start], [44, start + turn], [47, (start + end) / 2],
    [49, end - turn], [50, end], [52, end + .35 * turn], [68, end + turn],
    [77, end + 2 * turn, 1.1], [72, height - turn], [72, height]
  ]);
  const vertical = edge.map(([x, y]) => `${x.toFixed(4)}% ${y.toFixed(2)}px`);
  design.style.clipPath = `polygon(0 0, ${vertical.join(",")}, 0 100%)`;
}

// The curve scrolls with the document. Only layout changes require new samples.
const resize = new ResizeObserver(fitDivider);
for (const band of [design, shared, document.querySelector("#research .opening")]) {
  resize.observe(band);
}
wide.addEventListener("change", fitDivider);
