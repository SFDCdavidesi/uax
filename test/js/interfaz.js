export function art(i) {
  let repeat = (n, f) => Array.from({ length: n }, (_, k) => f(k)).join("");
  return `<svg class=art viewBox="-220 -100 440 200" aria-hidden="true"><g stroke="currentColor" fill="none" stroke-width="1.7" stroke-linejoin="round">
${
  i === 2
    ? `<g stroke-width="2.5">
      <path d="M-100 35L-68-46 0 0 68-46 100 35 0 62Z M-100 35L0 0 100 35M0 0V62M-68-46H68"/>
      ${[[-100,35],[-68,-46],[68,-46],[100,35],[0,62]].map(([x,y]) =>
        `<g transform="translate(${x} ${y})"><circle r="14" fill="#fff9f0"/><circle r="6" fill="#ef8847"/></g>`).join("")}
      <circle r="34" fill="#ffb479"/><circle r="28" fill="#fff9f0"/>
      <path d="M-17-6Q0-22 17-6M-11 1Q0-9 11 1M-5 8Q0 3 5 8" stroke-linecap="round" stroke-width="4"/>
      <circle cy="15" r="2" fill="currentColor"/></g>`
    : i
    ? `<g transform="rotate(-20)"><circle r="71" fill="#cdf5ed"/>${repeat(4, (k) => '<ellipse rx="' + (9 + 16 * k) + '" ry="71"/>')}${repeat(7, (k) => '<ellipse cy="' + (k - 3) * 19 + '" rx="' + Math.sqrt(5041 - 361 * (k - 3) ** 2) + '" ry="7"/>')}</g><g transform="rotate(-22)"><ellipse rx="135" ry="30"/><circle cx="115" cy="16" r="7" fill="currentColor"/><circle cx="-108" cy="-18" r="6" fill="white"/></g>`
    : `<g transform="scale(1 .56) rotate(45)">${repeat(4, (k) => '<g transform="rotate(' + 90 * k + ')">' + repeat(5, (j) => '<path d="M56 ' + (j - 2) * 22 + " h30 l24 " + (j - 2) * 14 + ' h24"/><circle cx="134" cy="' + (j - 2) * 36 + '" r="4" fill="currentColor"/>') + "</g>")}</g>
${repeat(3, (k) => '<g transform="translate(0 ' + (26 - k * 21) + ')"><path d="M-89 0v12L0 62l89-50V0" fill="#8887ed"/><path d="M0 50v12l89-50V0" fill="currentColor"/><path d="M-89 0L0-50 89 0 0 50Z" fill="#f3f2ff"/></g>')}
<path d="M-57-16L0-48 57-16 0 16Z" fill="#5956df"/><path stroke="white" d="M-17-23l-13 7 13 7M17-23l13 7-13 7M6-27L-6-5" stroke-width="3"/>`
}
<path d="M-153-53v18m-9-9h18M144 32v18m-9-9h18M115-65v12m-6-6h12"/></g></svg>`;
}
