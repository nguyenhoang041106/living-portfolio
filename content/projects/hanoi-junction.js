site.add({
  id: "hanoi-junction",
  title: "Hanoi junction",
  kind: "Traffic simulation",
  tagline: "Motorbike-heavy traffic at three Hanoi junctions, with lights and lanes you can change.",
  topics: ["control", "software"],
  summary: [
    "Every motorbike, car, bus and truck is simulated on its own. Change the green times, lanes or turns, then compare two designs with exactly the same vehicles arriving.",
    "Traffic counts, lanes and green times come from a study published in 2025."
  ],
  skills: ["Agent-based simulation", "Signal timing", "Statistics"],
  tech: ["JavaScript"],
  facts: [
    { text: "The delay at a simple signal agrees with Webster's formula within 15%.", source: "README.md" }
  ],
  limits: [
    "It cannot carry the full published traffic count, and its waits were not compared with measured waits.",
    "Its figures are not a prediction for the real junctions."
  ],
  images: [
    { file: "hanoi-junction.webp", alt: "Junction seen from above with motorbikes, cars and buses", caption: "The junction from above." },
    { file: "hanoi-junction-two.webp", alt: "Two versions of the same junction next to each other", caption: "Two designs with the same traffic." }
  ],
  demo: { file: "hanoi-junction.html", note: "Best on a computer." },
  repo: "https://github.com/nguyenhoang041106/hanoi-junction",
  repoPublic: true
});
