site.add({
  id: "plc-simulator",
  title: "PLC simulator",
  kind: "Ladder logic",
  tagline: "A ladder editor and a simulated controller, wired to four machines you can operate.",
  topics: ["plc"],
  summary: [
    "Draw a ladder program, run it and watch it control a garage door, a mixing tank, a pick and place arm or a station with two pumps. The controller is modelled on the Siemens S7-1200.",
    "The exercises try your program in several situations and show the moment where it went wrong."
  ],
  skills: ["PLC programming", "Ladder logic", "Machine sequences"],
  tech: ["JavaScript", "HTML", "SVG"],
  facts: [
    { text: "Four machines, seven worked examples and 13 exercises that are checked automatically.", source: "README.md" }
  ],
  limits: [
    "It does not replace TIA Portal, and it does not load programs into a real controller."
  ],
  images: [
    { file: "plc-simulator.webp", alt: "Ladder program next to a simulated machine", caption: "A ladder program running a machine." }
  ],
  demo: { file: "plc-simulator.html", note: "Best on a computer." },
  repo: "https://github.com/nguyenhoang041106/plc-simulator",
  repoPublic: true
});
