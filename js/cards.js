import { animate, stagger } from "https://esm.sh/animejs";

export default function initCards() {
  animate(".card", {
    opacity: [0, 1],
    y: [24, 0],
    delay: stagger(120),
    duration: 700,
    ease: "outBack",
  });
}
