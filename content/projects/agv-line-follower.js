site.add({
  id: "agv-line-follower",
  title: "Line-following AGV",
  kind: "Real robot, group project of three",
  tagline: "An ESP32 vehicle that follows a taped line and drives around a box in its way.",
  topics: ["robotics", "embedded"],
  summary: [
    "Five infrared sensors give the position of the line to a PD controller that runs every 10 ms. When the ultrasonic sensor sees an obstacle within 20 cm, the vehicle goes around it in eight timed steps and returns to the line."
  ],
  role: "TODO: which part of this group project was yours",
  skills: ["Embedded control", "PD control", "Sensors and motor drives", "Testing on hardware"],
  tech: ["ESP32", "MicroPython", "TB6612FNG", "TCRT5000", "HC-SR04"],
  facts: [
    { text: "10 of 10 test laps followed the line, and 20 of 20 laps with an obstacle were completed.", source: "README.md" }
  ],
  limits: [
    "The way around an obstacle is timed, so it depends on the battery voltage.",
    "Tested on one small track only."
  ],
  images: [
    { file: "agv-line-follower.webp", alt: "The vehicle from above: ESP32 board, motor driver, ribbon cable, two wheels and the ultrasonic sensor", caption: "The vehicle during a motor test, with its program on the screen behind it.", small: true },
    { file: "agv-line-follower-wiring.webp", alt: "Wiring diagram: ESP32, motor driver, sensors and battery", caption: "How the vehicle is wired (labels in Vietnamese).", fit: "contain" }
  ],
  demo: null,
  repo: "",
  repoPublic: true
});
