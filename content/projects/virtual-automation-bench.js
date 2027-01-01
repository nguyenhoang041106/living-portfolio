site.add({
  id: "virtual-automation-bench",
  title: "Virtual automation bench",
  kind: "Training tool",
  tagline: "Wire motor starters, write ladder logic and look for faults with a multimeter.",
  topics: ["plc"],
  summary: [
    "Start a motor direct-on-line, in both directions or star-delta with contactors, relays, timers and overload relays. A checker then operates your circuit to see whether it works.",
    "Two more benches use ladder logic: a conveyor sorter and a tank with PID control."
  ],
  skills: ["Motor starters", "Ladder logic", "Fault finding", "PID"],
  tech: ["JavaScript"],
  facts: [],
  limits: [
    "A simplified model for learning. Not for designing or checking real electrical work."
  ],
  images: [
    { file: "virtual-automation-bench.webp", alt: "Motor starter circuit with contactors on the virtual bench", caption: "The wiring bench." }
  ],
  demo: { file: "virtual-automation-bench.html", note: "Best on a computer." },
  repo: "https://github.com/nguyenhoang041106/virtual-automation-bench",
  repoPublic: true
});
