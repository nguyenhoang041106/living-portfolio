site.add({
  id: "control-arena",
  title: "Control arena",
  kind: "Control theory",
  tagline: "PID, LQR and a learned controller face the same two plants under the same rules.",
  topics: ["control"],
  summary: [
    "Three controllers balance an inverted pendulum and hold the speed of a DC motor. You can push the plant and compare how each one recovers.",
    "The learned controller is a small neural network trained with an evolution strategy. It does not win: it ties on the pendulum, where it settles slowest, and does worse on the motor."
  ],
  skills: ["PID", "LQR", "State-space models", "Learned control"],
  tech: ["JavaScript"],
  facts: [
    { text: "On the motor, the learned controller needs 0.7 to 1.7 s to recover from a load change, over three training runs; PID and LQR need under 0.2 s.", source: "README.md" },
    { text: "On the pendulum all three reach the same score, but the learned controller stops 2.5 cm off centre.", source: "README.md" }
  ],
  limits: ["Simulation only: no real pendulum or motor was used."],
  images: [
    { file: "control-arena.webp", alt: "Three controllers balancing the same pendulum side by side", caption: "The three controllers side by side." }
  ],
  demo: { file: "control-arena.html", note: "" },
  repo: "https://github.com/nguyenhoang041106/control-arena",
  repoPublic: true
});
