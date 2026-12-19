const models = [
  {
    id: "earth",
    title: "Our home, Earth",
    subject: "SCIENCE · EARTH & SPACE",
    category: "Science",
    topic: "Earth & Space",
    caption: "A living world, seen from a new angle.",
    labelTop: "ATMOSPHERE",
    labelBottom: "OUR BLUE PLANET",
    icon: "◉",
    lessonTitle: "Get to know Earth",
    intro: "Our planet is a constantly moving system. Look closely at its layers and the pieces that make life possible.",
    points: [
      ["Find the atmosphere.", "This thin layer of gases surrounds Earth and helps protect life on the surface."],
      ["Look for the oceans.", "Water covers about 71% of Earth’s surface and connects ecosystems around the globe."]
    ],
    question: "Quick check: What percentage of Earth’s surface is covered by water?",
    answer: "About 71% of Earth’s surface is covered by water."
  },
  {
    id: "atom",
    title: "Inside an atom",
    subject: "SCIENCE · CHEMISTRY",
    category: "Science",
    topic: "Chemistry",
    caption: "A tiny structure with a big role in everything.",
    labelTop: "ELECTRON CLOUD",
    labelBottom: "NUCLEUS AT THE CENTER",
    icon: "✣",
    lessonTitle: "Meet the atom",
    intro: "Atoms are the building blocks of matter. This simplified model highlights the tiny central nucleus and the surrounding electron cloud.",
    points: [
      ["Start at the center.", "The nucleus contains protons and neutrons and holds most of an atom’s mass."],
      ["Notice the space around it.", "Electrons occupy regions around the nucleus; their positions are not fixed little paths."]
    ],
    question: "Quick check: Which two particles are found in an atom’s nucleus?",
    answer: "Protons and neutrons are found in the nucleus."
  },
  {
    id: "molecule",
    title: "Water molecule",
    subject: "SCIENCE · CHEMISTRY",
    category: "Science",
    topic: "Chemistry",
    caption: "See how atoms come together to make H₂O.",
    labelTop: "HYDROGEN",
    labelBottom: "OXYGEN",
    icon: "◌",
    lessonTitle: "How water is made",
    intro: "A water molecule is made from two hydrogen atoms bonded to one oxygen atom. Together, they form the H₂O we know.",
    points: [
      ["Find the larger atom.", "Oxygen is shown at the center, bonded to two smaller hydrogen atoms."],
      ["Follow the connections.", "The shared bonds help hold the atoms together as one water molecule."]
    ],
    question: "Quick check: How many hydrogen atoms are in one water molecule?",
    answer: "There are two hydrogen atoms in a water molecule: H₂O."
  },
  {
    id: "dna",
    title: "DNA double helix",
    subject: "SCIENCE · BIOLOGY",
    category: "Science",
    topic: "Biology",
    caption: "A twisting ladder carries instructions for life.",
    labelTop: "BASE PAIRS",
    labelBottom: "DOUBLE HELIX",
    icon: "⌁",
    lessonTitle: "Explore the DNA helix",
    intro: "DNA stores instructions used by living things. Its famous double-helix shape looks like a twisted ladder.",
    points: [
      ["Trace both strands.", "The two outer strands form the sides of the DNA ladder."],
      ["Look between them.", "Paired chemical bases connect the strands and help encode information."]
    ],
    question: "Quick check: What shape is commonly used to describe DNA?",
    answer: "DNA is commonly described as a double helix, like a twisted ladder."
  },
  {
    id: "geometry",
    title: "A 3D cube",
    subject: "GEOMETRY · SOLID SHAPES",
    category: "Geometry",
    topic: "Geometry",
    caption: "Six square faces make one solid shape.",
    labelTop: "SQUARE FACES",
    labelBottom: "A SOLID SHAPE",
    icon: "◇",
    lessonTitle: "Get to know a cube",
    intro: "A cube is a three-dimensional shape with equal edges and square faces. Rotate it to see how its faces fit together.",
    points: [
      ["Count the faces.", "A cube has six square faces, with three visible at once from most angles."],
      ["Follow an edge.", "Each edge is shared by two faces. A cube has 12 edges and 8 corners."]
    ],
    question: "Quick check: How many edges does a cube have?",
    answer: "A cube has 12 edges."
  }
];

const modelList = document.querySelector("#model-list");
const searchInput = document.querySelector("#model-search");
const stage = document.querySelector("#model-stage");
const art = document.querySelector("#model-art");
const notes = document.querySelector("#study-notes");
const saveStatus = document.querySelector("#save-status");
let selectedModel = models[0];
let selectedCategory = "All";
let rotationX = -8;
let rotationY = 0;
let pointerPosition;
let saveTimeout;

function renderModelList() {
  const query = searchInput.value.trim().toLowerCase();
  const visibleModels = models.filter((model) => {
    const matchesCategory = selectedCategory === "All" || model.category === selectedCategory;
    const matchesQuery = `${model.title} ${model.topic} ${model.subject}`.toLowerCase().includes(query);
    return matchesCategory && matchesQuery;
  });

  modelList.replaceChildren();
  document.querySelector("#model-count").textContent = String(visibleModels.length).padStart(2, "0");

  if (visibleModels.length === 0) {
    const emptyMessage = document.createElement("p");
    emptyMessage.className = "empty-results";
    emptyMessage.textContent = "No models found. Try another topic.";
    modelList.append(emptyMessage);
    return;
  }

  visibleModels.forEach((model) => {
    const button = document.createElement("button");
    button.className = `model-item${model.id === selectedModel.id ? " selected" : ""}`;
    button.type = "button";
    button.dataset.model = model.id;
    button.setAttribute("aria-pressed", String(model.id === selectedModel.id));

    const thumb = document.createElement("span");
    thumb.className = "model-thumb";
    thumb.setAttribute("aria-hidden", "true");
    const icon = document.createElement("span");
    icon.textContent = model.icon;
    thumb.append(icon);

    const copy = document.createElement("span");
    copy.className = "model-item-copy";
    const title = document.createElement("strong");
    title.textContent = model.title;
    const topic = document.createElement("span");
    topic.textContent = model.topic;
    copy.append(title, topic);

    const arrow = document.createElement("span");
    arrow.className = "model-item-arrow";
    arrow.setAttribute("aria-hidden", "true");
    arrow.textContent = "↗";
    button.append(thumb, copy, arrow);
    button.addEventListener("click", () => selectModel(model));
    modelList.append(button);
  });
}

function renderLesson() {
  document.querySelector("#lesson-title").textContent = selectedModel.lessonTitle;
  document.querySelector("#lesson-intro").textContent = selectedModel.intro;
  document.querySelector("#check-question").textContent = selectedModel.question;
  document.querySelector("#check-answer").textContent = selectedModel.answer;
  const points = document.querySelector("#lesson-points");
  points.replaceChildren();
  selectedModel.points.forEach(([heading, detail], index) => {
    const point = document.createElement("div");
    point.className = "lesson-point";
    const number = document.createElement("span");
    number.className = "point-number";
    number.textContent = `0${index + 1}`;
    const text = document.createElement("p");
    const strong = document.createElement("strong");
    strong.textContent = heading;
    text.append(strong, ` ${detail}`);
    point.append(number, text);
    points.append(point);
  });
}

function addVisualNode(parent, tagName, className) {
  const node = document.createElement(tagName);
  node.className = className;
  parent.append(node);
  return node;
}

function renderModelArt(modelId) {
  art.replaceChildren();
  const addSpan = (className) => addVisualNode(art, "span", className);

  if (modelId === "earth") {
    const sphere = addVisualNode(art, "div", "earth-sphere");
    ["continent continent-one", "continent continent-two", "continent continent-three", "earth-shine"]
      .forEach((className) => addVisualNode(sphere, "span", className));
    addSpan("earth-moon");
  } else if (modelId === "atom") {
    ["electron", "electron", "electron", "nucleus", "electron-dot", "electron-dot dot-two"]
      .forEach(addSpan);
  } else if (modelId === "molecule") {
    ["bond bond-one", "bond bond-two", "bond bond-three", "atom atom-center", "atom atom-one", "atom atom-two", "atom atom-three"]
      .forEach(addSpan);
  } else if (modelId === "dna") {
    ["strand strand-one", "strand strand-two", "rung", "rung", "rung", "rung", "rung", "rung"]
      .forEach(addSpan);
  } else if (modelId === "geometry") {
    const cube = addVisualNode(art, "div", "cube");
    ["front", "back", "right", "left", "top", "bottom"]
      .forEach((side) => addVisualNode(cube, "span", `face ${side}`));
  }
}

function setRevealLabel(button, expanded) {
  button.replaceChildren(document.createTextNode(expanded ? "Hide answer " : "Reveal answer "));
  const icon = document.createElement("span");
  icon.setAttribute("aria-hidden", "true");
  icon.textContent = expanded ? "↘" : "↗";
  button.append(icon);
}

function loadNotes() {
  try {
    notes.value = localStorage.getItem(`3d-universe-notes-${selectedModel.id}`) || "";
    saveStatus.textContent = "Saved on this device";
  } catch {
    notes.value = "";
    saveStatus.textContent = "Notes unavailable here";
  }
}

function selectModel(model) {
  selectedModel = model;
  rotationX = -8;
  rotationY = 0;
  document.querySelector("#model-subject").textContent = model.subject;
  document.querySelector("#model-title").textContent = model.title;
  document.querySelector("#model-caption").textContent = model.caption;
  document.querySelector("#meta-icon").textContent = model.icon;
  document.querySelector("#stage-label-top").textContent = model.labelTop;
  document.querySelector("#stage-label-bottom").textContent = model.labelBottom;
  const viewerIndex = document.querySelector("#viewer-index");
  const total = document.createElement("span");
  total.textContent = `/ ${String(models.length).padStart(2, "0")}`;
  viewerIndex.replaceChildren(document.createTextNode(`${String(models.indexOf(model) + 1).padStart(2, "0")} `), total);
  stage.setAttribute("aria-label", `Interactive 3D model of ${model.title}. Drag or use arrow keys to rotate.`);
  art.className = `model-art ${model.id}-art`;
  renderModelArt(model.id);
  art.style.transform = `rotateX(${rotationX}deg) rotateY(${rotationY}deg)`;
  document.querySelector("#check-answer").hidden = true;
  const revealButton = document.querySelector("#reveal-answer");
  revealButton.setAttribute("aria-expanded", "false");
  setRevealLabel(revealButton, false);
  renderModelList();
  renderLesson();
  loadNotes();
}

document.querySelectorAll(".category-button").forEach((button) => {
  button.addEventListener("click", () => {
    selectedCategory = button.dataset.category;
    document.querySelectorAll(".category-button").forEach((categoryButton) => {
      const selected = categoryButton === button;
      categoryButton.classList.toggle("selected", selected);
      categoryButton.setAttribute("aria-pressed", String(selected));
    });
    renderModelList();
  });
});

searchInput.addEventListener("input", renderModelList);
document.addEventListener("keydown", (event) => {
  if (event.key === "/" && !["INPUT", "TEXTAREA"].includes(document.activeElement.tagName)) {
    event.preventDefault();
    searchInput.focus();
  }
});

document.querySelector("#reveal-answer").addEventListener("click", (event) => {
  const answer = document.querySelector("#check-answer");
  const expanded = event.currentTarget.getAttribute("aria-expanded") === "true";
  answer.hidden = expanded;
  event.currentTarget.setAttribute("aria-expanded", String(!expanded));
  setRevealLabel(event.currentTarget, !expanded);
});

document.querySelector("#reset-view").addEventListener("click", () => {
  rotationX = -8;
  rotationY = 0;
  art.style.transform = `rotateX(${rotationX}deg) rotateY(${rotationY}deg)`;
});

stage.addEventListener("pointerdown", (event) => {
  pointerPosition = { x: event.clientX, y: event.clientY };
  stage.setPointerCapture(event.pointerId);
});

stage.addEventListener("pointermove", (event) => {
  if (!pointerPosition) return;
  rotationY += (event.clientX - pointerPosition.x) * 0.65;
  rotationX -= (event.clientY - pointerPosition.y) * 0.5;
  rotationX = Math.max(-65, Math.min(65, rotationX));
  pointerPosition = { x: event.clientX, y: event.clientY };
  art.style.transform = `rotateX(${rotationX}deg) rotateY(${rotationY}deg)`;
});

function stopDragging() {
  pointerPosition = undefined;
}

stage.addEventListener("pointerup", stopDragging);
stage.addEventListener("pointercancel", stopDragging);
stage.addEventListener("lostpointercapture", stopDragging);
stage.addEventListener("keydown", (event) => {
  const step = event.shiftKey ? 20 : 10;
  if (!["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight"].includes(event.key)) return;
  event.preventDefault();
  if (event.key === "ArrowUp") rotationX = Math.max(-65, rotationX - step);
  if (event.key === "ArrowDown") rotationX = Math.min(65, rotationX + step);
  if (event.key === "ArrowLeft") rotationY -= step;
  if (event.key === "ArrowRight") rotationY += step;
  art.style.transform = `rotateX(${rotationX}deg) rotateY(${rotationY}deg)`;
});

notes.addEventListener("input", () => {
  saveStatus.textContent = "Saving…";
  clearTimeout(saveTimeout);
  saveTimeout = setTimeout(() => {
    try {
      localStorage.setItem(`3d-universe-notes-${selectedModel.id}`, notes.value);
      saveStatus.textContent = "Saved on this device";
    } catch {
      saveStatus.textContent = "Could not save notes";
    }
  }, 300);
});

selectModel(selectedModel);
