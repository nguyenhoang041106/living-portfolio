site.add({
  id: "circuit-lab",
  title: "Circuit lab",
  kind: "Circuit simulator",
  tagline: "Draw a circuit and see its operating point, its response over time and its frequency response.",
  topics: ["control", "software"],
  summary: [
    "The solver is built from scratch on modified nodal analysis, with resistors, capacitors, inductors, sources, diodes, transistors and op-amps. One view shows the equations it solves."
  ],
  skills: ["Circuit analysis", "Numerical methods"],
  tech: ["JavaScript"],
  facts: [
    { text: "2,000 random DC, 600 AC and 300 transient cases were compared with ngspice, each with and without transistors. The largest difference was 0.24% of the signal.", source: "docs/verification.md" }
  ],
  limits: ["No MOSFETs or Zener diodes, and op-amps are idealised."],
  images: [
    { file: "circuit-lab.webp", alt: "Bridge rectifier circuit with its voltage curves", caption: "The bridge rectifier example." }
  ],
  demo: { file: "circuit-lab.html", note: "" },
  repo: "https://github.com/nguyenhoang041106/circuit-lab",
  repoPublic: true
});
