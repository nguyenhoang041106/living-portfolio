site.add({
  id: "st-compiler",
  title: "Structured Text compiler",
  kind: "IEC 61131-3",
  tagline: "Compiles PLC programs in Structured Text to WebAssembly and runs them against simulated machines.",
  topics: ["plc", "software"],
  summary: [
    "Write Structured Text in the browser, then run it, pause at a breakpoint, step through it or force a value, as in a PLC tool. Five simulated machines respond to the outputs.",
    "The compiler covers a subset of IEC 61131-3 Structured Text."
  ],
  skills: ["PLC programming", "IEC 61131-3", "Compiler design"],
  tech: ["JavaScript", "WebAssembly", "Structured Text"],
  facts: [
    { text: "Random programs gave the same results as MATIEC, an open-source IEC 61131-3 compiler, in all 272,000 compared values.", source: "docs/verification.md" }
  ],
  limits: [
    "A subset of the language: no strings or pointers, for example.",
    "It does not run on a real PLC and claims no conformance to the standard."
  ],
  images: [
    { file: "st-compiler.webp", alt: "Structured Text editor next to a running simulated machine", caption: "A program running a machine." },
    { file: "st-compiler-paused.webp", alt: "Program paused at a breakpoint with variable values", caption: "Paused at a breakpoint." }
  ],
  demo: { file: "st-compiler.html", note: "Best on a computer." },
  repo: "https://github.com/nguyenhoang041106/st-compiler",
  repoPublic: true
});
