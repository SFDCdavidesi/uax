export function shuffle(a) {
  for (let j = a.length - 1; j > 0; j--) {
    let k = Math.floor(Math.random() * (j + 1));
    [a[j], a[k]] = [a[k], a[j]];
  }
  return a;
}

export function elegir(banco, units) {
  const candidates = shuffle(banco.filter((q) => units.includes(q[0])));
  return [...new Map(candidates.map((q) => [q[2], q])).values()];
}
