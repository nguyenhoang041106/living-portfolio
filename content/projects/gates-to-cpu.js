site.add({
  id: "gates-to-cpu",
  title: "Gates to CPU",
  kind: "Digital logic",
  tagline: "A small computer built from NAND gates, with a course that teaches each step.",
  topics: ["software"],
  summary: [
    "Start with NOT made from NAND and end with programs for your own processor. The calculator and the snake game run on the gate circuit itself."
  ],
  skills: ["Digital logic", "Computer architecture", "Assembly"],
  tech: ["JavaScript"],
  facts: [
    { text: "The processor is made of 2,461 NAND gates and 167 flip-flops; the course has 30 levels.", source: "README.md" }
  ],
  limits: [
    "A simulator: it has not been built as a chip or run on an FPGA."
  ],
  images: [
    { file: "gates-to-cpu.webp", alt: "The logic workbench with the first level of the course", caption: "The course." }
  ],
  demo: { file: "gates-to-cpu.html", note: "Best on a computer." },
  repo: "https://github.com/nguyenhoang041106/gates-to-cpu",
  repoPublic: true
});
