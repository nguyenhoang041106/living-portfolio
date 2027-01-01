site.add({
  id: "agv-digital-twin",
  title: "AGV with a digital twin",
  kind: "Real robot and simulator",
  tagline: "A small ESP32 vehicle that plans its own route, and a simulator that runs the same planning code.",
  topics: ["robotics", "embedded"],
  summary: [
    "The vehicle drives on a 3 by 3 grid of tape. It plans the shortest route, checks the way ahead with an ultrasonic sensor and plans again when it finds a box.",
    "The planning and node-handling files are the same on the robot (MicroPython) and in the simulator (Python), so a run on the floor can be compared with its twin action by action."
  ],
  skills: ["Embedded control", "Path planning", "Sensors and motor drives", "Testing on hardware"],
  tech: ["ESP32", "MicroPython", "Python", "TB6612FNG", "HC-SR04", "Infrared line sensors"],
  facts: [
    { text: "In two recorded missions with an unknown box, the robot carried out the same 11 and 9 actions that the twin predicted, and arrived.", source: "simulation/results/real_runs/real_tests_summary.md" },
    { text: "Over 14 recorded driving runs the twin's path was 1.3 cm from the robot's on average (RMS); the worst run was 3.2 cm.", source: "README.md" },
    { text: "Floor tests showed that the motors kept coasting after a stop, so turns ended differently every time. Braking them briefly fixed it.", source: "simulation/results/real_runs/real_tests_summary.md" }
  ],
  limits: [
    "One small robot on one small grid. The vehicle has no wheel encoders.",
    "Fleets of 2 to 6 vehicles exist in simulation only."
  ],
  images: [
    { file: "agv-digital-twin.webp", alt: "The simulated vehicle on its grid, driving around a box", caption: "The twin drives a mission and plans again at a box.", still: "agv-digital-twin-still.webp", fit: "contain", small: true },
    { file: "agv-digital-twin-paths.webp", alt: "Charts of the robot's path and the twin's path drawn over each other", caption: "Path of the real robot against its twin." }
  ],
  demo: null,
  repo: "https://github.com/nguyenhoang041106/agv-grid-nav-digital-twin",
  repoPublic: true
});
