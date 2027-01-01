site.add({
  id: "kv-store",
  title: "Key-value store",
  kind: "Database in Go",
  tagline: "A small database that keeps every confirmed write, tested by crashing it thousands of times.",
  topics: ["software"],
  summary: [
    "It has a write-ahead log, background compaction and crash recovery, and speaks part of the Redis protocol. It uses the Go standard library only."
  ],
  skills: ["Storage and recovery", "Concurrency", "Network protocols"],
  tech: ["Go"],
  facts: [
    { text: "In 3,900 test rounds with 5,175 crashes, no confirmed write was lost when every write is synced.", source: "docs/testing.md" }
  ],
  limits: ["Slower than Redis for reads and for grouped writes.", "Power loss was tested in simulation only."],
  images: [
    { file: "kv-store.webp", alt: "Status page with operations per second and storage figures", caption: "The status page." }
  ],
  demo: null,
  repo: "https://github.com/nguyenhoang041106/kv-store",
  repoPublic: true
});
