site.add({
  id: "tiny-rtos",
  title: "Tiny RTOS",
  kind: "Embedded software",
  tagline: "A small preemptive real-time kernel for the Arm Cortex-M3, written in C.",
  topics: ["embedded", "software"],
  summary: [
    "The kernel has priorities, semaphores, message queues and mutexes with priority inheritance. Kernel and port together are about 1,300 lines.",
    "The demo shows a priority inversion step by step, with and without inheritance."
  ],
  skills: ["Real-time systems", "Embedded C", "Scheduling"],
  tech: ["C", "Arm assembly", "QEMU"],
  facts: [
    { text: "In the inversion example the urgent task waits 230 ticks without priority inheritance and misses its 100-tick deadline; with it, the wait is 30 ticks.", source: "README.md" },
    { text: "The kernel matched a separate Python model in all 20,000 random test scripts.", source: "PROGRESS.md" }
  ],
  limits: ["It has run in the QEMU emulator only, never on a real board."],
  images: [
    { file: "tiny-rtos.webp", alt: "Timeline of three tasks showing a priority inversion", caption: "A priority inversion on a timeline." }
  ],
  demo: { file: "tiny-rtos.html", note: "" },
  repo: "https://github.com/nguyenhoang041106/tiny-rtos",
  repoPublic: true
});
