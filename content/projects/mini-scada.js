site.add({
  id: "mini-scada",
  title: "Mini SCADA",
  kind: "Plant monitoring",
  tagline: "A simulated water treatment plant with a Modbus TCP server and an operator screen.",
  topics: ["plc"],
  summary: [
    "The plant, the Modbus TCP server and the operator dashboard need nothing but Python. The dashboard has a live diagram, trends, alarms to acknowledge and an event log.",
    "The demo here plays back a recording, so the plant controls are switched off in it."
  ],
  skills: ["HMI and SCADA", "Modbus TCP", "Alarms and trends", "Process simulation"],
  tech: ["Python", "Modbus TCP", "JavaScript"],
  facts: [
    { text: "The Modbus TCP protocol is implemented from the frames up, without a Modbus library.", source: "README.md" }
  ],
  limits: [
    "A teaching project: no login, no encryption, meant for one computer.",
    "The plant is simulated; no real plant or controller was connected."
  ],
  images: [
    { file: "mini-scada.webp", alt: "Operator screen with tanks, pumps and live values", caption: "The plant overview." },
    { file: "mini-scada-trends.webp", alt: "Trend charts of tank levels and flows", caption: "Trends." },
    { file: "mini-scada-alarms.webp", alt: "Alarm list", caption: "Alarms." }
  ],
  demo: { file: "mini-scada.html", note: "Plays a recorded run." },
  repo: "https://github.com/nguyenhoang041106/mini-scada",
  repoPublic: true
});
